/**
 * LW Broadcaster camera training: email the lead when a volunteer completes the course.
 *
 * Runs in Google Apps Script under the Google account that owns the Firebase project
 * (it reads Firestore with that account's own access, so the page's security rules are
 * unchanged and no key or password is stored here). Every 15 minutes it looks at
 * progress/{uid}. "Completed" means all 8 module quizzes passed and a medal on every
 * required drill, the same rule the training page uses before the last quiz.
 * The email holds only the nickname and the course result: nothing else is collected.
 * It goes to the account that runs the script, once per volunteer.
 *
 * Setup: see README.md in this folder. Run setup() once; run checkNow() to test.
 */
const PROJECT_ID = 'lw-broadcaster-training';
const QUIZZES = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8'];
const DRILLS = ['cross', 'headroom', 'thirds', 'follow', 'push', 'preset'];
const PAGE = 'https://shippster.github.io/ptz-pad/practice/';
const BASE = 'https://firestore.googleapis.com/v1/projects/' + PROJECT_ID + '/databases/(default)/documents/';

/** Run once: starts the 15-minute check, and runs one right away (anyone who already finished is reported then). */
function setup() {
  ScriptApp.getProjectTriggers().filter((t) => t.getHandlerFunction() === 'checkNow').forEach((t) => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('checkNow').timeBased().everyMinutes(15).create();
  checkNow();
}

/** Looks for new completions and emails each one once. */
function checkNow() {
  const props = PropertiesService.getScriptProperties();
  const sent = JSON.parse(props.getProperty('sent') || '{}');
  const done = findCompletions_(listDocs_('progress'), sent);
  if (!done.length) return 0;
  const to = Session.getEffectiveUser().getEmail();
  for (const c of done) {
    const v = getDoc_('volunteers/' + c.uid) || {};
    const name = String(v.nickname || 'A volunteer').slice(0, 40);
    MailApp.sendEmail({
      to: to,
      subject: 'Camera training: ' + name + ' completed the course',
      body: name + (v.role === 'lead' ? ' (lead)' : '') + ' has passed all 8 module quizzes and earned a medal on every drill in the LW Broadcaster camera training.\n\n'
        + 'You can see their progress in the Leads tab: ' + PAGE + '#leads\n\n'
        + '(Sent by the completion alert script. Each volunteer is reported once.)',
    });
    sent[c.uid] = new Date().toISOString();
    props.setProperty('sent', JSON.stringify(sent)); // saved after each email, so a failure never repeats earlier ones
  }
  return done.length;
}

/** Pure check, kept apart so it can be tested without Google services. */
function findCompletions_(docs, sent) {
  return docs.filter((d) => !sent[d.uid] && isComplete_(d.data)).map((d) => ({ uid: d.uid }));
}
function isComplete_(p) {
  const quiz = (p && p.quiz) || {}, drills = (p && p.drills) || {};
  return QUIZZES.every((id) => quiz[id] && quiz[id].passed === true)
    && DRILLS.every((id) => drills[id] && Number(drills[id].tier) >= 1);
}

/* ---------- Firestore REST, read only ---------- */
function fetch_(url) {
  const r = UrlFetchApp.fetch(url, { headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken() }, muteHttpExceptions: true });
  if (r.getResponseCode() === 404) return null;
  if (r.getResponseCode() !== 200) throw new Error('Firestore ' + r.getResponseCode() + ': ' + r.getContentText().slice(0, 300));
  return JSON.parse(r.getContentText());
}
function listDocs_(collection) {
  const out = []; let token = '';
  do {
    const j = fetch_(BASE + collection + '?pageSize=300' + (token ? '&pageToken=' + encodeURIComponent(token) : '')) || {};
    for (const d of j.documents || []) out.push({ uid: d.name.split('/').pop(), data: fromFields_(d.fields) });
    token = j.nextPageToken || '';
  } while (token);
  return out;
}
function getDoc_(path) { const d = fetch_(BASE + path); return d ? fromFields_(d.fields) : null; }
function fromFields_(f) { const o = {}; for (const k in f || {}) o[k] = fromValue_(f[k]); return o; }
function fromValue_(v) {
  if ('mapValue' in v) return fromFields_(v.mapValue.fields);
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(fromValue_);
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('stringValue' in v) return v.stringValue;
  if ('timestampValue' in v) return v.timestampValue;
  return null;
}
