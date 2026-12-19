// Tests for accounts/firestore.rules against the Firestore emulator.
// Run from this folder:
//   npm i --no-save firebase@13 @firebase/rules-unit-testing@6 firebase-tools@15
//   npx firebase-tools emulators:exec --only firestore --project demo-ptz-pad "node test-rules.mjs"
import { readFileSync } from 'node:fs';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { doc, getDoc, setDoc, updateDoc, deleteDoc, addDoc, collection, getDocs, serverTimestamp } from 'firebase/firestore';

const env = await initializeTestEnvironment({
  projectId: 'demo-ptz-pad',
  firestore: { rules: readFileSync(new URL('./firestore.rules', import.meta.url), 'utf8'), host: '127.0.0.1', port: 8080 },
});
let failed = 0;
async function t(name, fn) {
  try { await fn(); console.log('ok   ' + name); } catch (e) { failed++; console.log('FAIL ' + name + ': ' + e.message); }
}
const as = (uid) => env.authenticatedContext(uid).firestore();
const anon = env.unauthenticatedContext().firestore();
const vol = (nickname, handle) => ({ nickname, handle, role: 'volunteer', approved: false, created: serverTimestamp() });
const prog = { quiz: { m1: { best: 100, passed: true, firstTry: true, perfect: true, attempts: 1 } }, drills: { cross: { tier: 3, attempts: 1 } }, updated: serverTimestamp() };

// a lead made by hand in the console
await env.withSecurityRulesDisabled(async (c) => {
  await setDoc(doc(c.firestore(), 'volunteers/lead1'), { nickname: 'Micah', handle: 'micah', role: 'lead', approved: true, created: new Date() });
});

await t('signed-out visitors can read nothing', () => assertFails(getDoc(doc(anon, 'volunteers/lead1'))));
await t('a volunteer creates their own account', () => assertSucceeds(setDoc(doc(as('a'), 'volunteers/a'), vol('Sam', 'sam'))));
await t('nobody signs up as a lead', () => assertFails(setDoc(doc(as('b'), 'volunteers/b'), { ...vol('Bo', 'bo1'), role: 'lead' })));
await t('nobody signs up pre-approved', () => assertFails(setDoc(doc(as('b'), 'volunteers/b'), { ...vol('Bo', 'bo1'), approved: true })));
await t('no extra fields such as email', () => assertFails(setDoc(doc(as('b'), 'volunteers/b'), { ...vol('Bo', 'bo1'), email: 'x@example.com' })));
await t('no account for someone else', () => assertFails(setDoc(doc(as('b'), 'volunteers/c'), vol('Cy', 'cy1'))));
await t('a volunteer cannot promote themselves', () => assertFails(updateDoc(doc(as('a'), 'volunteers/a'), { role: 'lead' })));
await t('a volunteer cannot approve themselves', () => assertFails(updateDoc(doc(as('a'), 'volunteers/a'), { approved: true })));
await t('a volunteer saves their own progress', () => assertSucceeds(setDoc(doc(as('a'), 'progress/a'), prog)));
await t('progress needs an account first', () => assertFails(setDoc(doc(as('z'), 'progress/z'), prog)));
await t('progress takes no extra fields', () => assertFails(setDoc(doc(as('a'), 'progress/a'), { ...prog, name: 'Sam Smith' })));
await t('a volunteer cannot write someone else\'s progress', async () => {
  await setDoc(doc(as('b'), 'volunteers/b'), vol('Bo', 'bo1'));
  await assertFails(setDoc(doc(as('a'), 'progress/b'), prog));
});
await t('a volunteer cannot read someone else\'s progress', () => assertFails(getDoc(doc(as('b'), 'progress/a'))));
await t('a volunteer cannot list the roster', () => assertFails(getDocs(collection(as('a'), 'volunteers'))));
await t('a volunteer logs their own event', () => assertSucceeds(addDoc(collection(as('a'), 'events/a/log'), { source: 'course', kind: 'quiz', module: 1, score: 100, attempt: 1, xp: 100, ts: serverTimestamp() })));
await t('a volunteer cannot sign themselves off', () => assertFails(setDoc(doc(as('a'), 'signoffs/a'), { by: 'Sam', byUid: 'a', at: serverTimestamp() })));
await t('a lead lists the roster', () => assertSucceeds(getDocs(collection(as('lead1'), 'volunteers'))));
await t('a lead reads progress', () => assertSucceeds(getDoc(doc(as('lead1'), 'progress/a'))));
await t('a lead approves an account', () => assertSucceeds(updateDoc(doc(as('lead1'), 'volunteers/a'), { approved: true })));
await t('a lead cannot rename someone', () => assertFails(updateDoc(doc(as('lead1'), 'volunteers/a'), { nickname: 'X' })));
await t('a lead records a sign-off', () => assertSucceeds(setDoc(doc(as('lead1'), 'signoffs/a'), { by: 'Micah', byUid: 'lead1', at: serverTimestamp() })));
await t('a sign-off names the real lead', () => assertFails(setDoc(doc(as('lead1'), 'signoffs/b'), { by: 'Micah', byUid: 'someoneelse', at: serverTimestamp() })));
await t('a volunteer reads their own sign-off', () => assertSucceeds(getDoc(doc(as('a'), 'signoffs/a'))));
await t('a lead makes another lead', () => assertSucceeds(updateDoc(doc(as('lead1'), 'volunteers/b'), { role: 'lead' })));
await t('a volunteer saves their own key', () => assertSucceeds(setDoc(doc(as('b'), 'keys/b'), { key: 'noble-pebble-oasis-yarrow-96' })));
await t('a volunteer reads their own key', () => assertSucceeds(getDoc(doc(as('b'), 'keys/b'))));
await t('a volunteer cannot read someone else\'s key', () => assertFails(getDoc(doc(as('a'), 'keys/b'))));
await t('a volunteer cannot write someone else\'s key', () => assertFails(setDoc(doc(as('a'), 'keys/b'), { key: 'aaaa-bbbb-cccc-dddd-11' })));
await t('a key holds nothing else', () => assertFails(setDoc(doc(as('b'), 'keys/b'), { key: 'noble-pebble-oasis-yarrow-96', email: 'x@example.com' })));
await t('a lead reads a key', () => assertSucceeds(getDoc(doc(as('lead1'), 'keys/b'))));
await t('signed-out visitors cannot read keys', () => assertFails(getDoc(doc(anon, 'keys/b'))));
await t('a volunteer cannot delete someone else\'s key', () => assertFails(deleteDoc(doc(as('a'), 'keys/b'))));
await t('a volunteer deletes their own key after setting a password', () => assertSucceeds(deleteDoc(doc(as('b'), 'keys/b'))));
const entry = (nickname, xp) => ({ nickname, xp, updated: serverTimestamp() });
await t('an approved volunteer posts to the leaderboard', () => assertSucceeds(setDoc(doc(as('a'), 'board/a'), entry('Sam', 500))));
await t('the leaderboard uses the account nickname', () => assertFails(setDoc(doc(as('a'), 'board/a'), entry('Someone else', 500))));
await t('the leaderboard holds nothing else', () => assertFails(setDoc(doc(as('a'), 'board/a'), { ...entry('Sam', 500), email: 'x@example.com' })));
await t('leaderboard XP stays in range', () => assertFails(setDoc(doc(as('a'), 'board/a'), entry('Sam', 99999))));
await t('nobody posts for someone else', () => assertFails(setDoc(doc(as('a'), 'board/b'), entry('Bo', 10))));
await t('a volunteer not yet approved is on the leaderboard too', async () => {
  await setDoc(doc(as('c'), 'volunteers/c'), vol('Cy', 'cy1'));
  await assertSucceeds(setDoc(doc(as('c'), 'board/c'), entry('Cy', 10)));
});
await t('someone without an account record is not on the leaderboard', () => assertFails(setDoc(doc(as('nobody'), 'board/nobody'), entry('Ghost', 10))));
await t('signed-in volunteers read the leaderboard', () => assertSucceeds(getDocs(collection(as('c'), 'board'))));
await t('signed-out visitors cannot read the leaderboard', () => assertFails(getDocs(collection(anon, 'board'))));
await t('a lead removes a leaderboard entry', () => assertSucceeds(deleteDoc(doc(as('lead1'), 'board/a'))));
await t('a lead removes an account', () => assertSucceeds(deleteDoc(doc(as('lead1'), 'volunteers/a'))));

await env.cleanup();
console.log(failed ? `${failed} failed` : 'all passed');
process.exit(failed ? 1 : 0);
