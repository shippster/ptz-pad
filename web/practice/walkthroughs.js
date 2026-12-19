/*
  Video walkthroughs for the camera course: window.PTZ_WALKTHROUGHS, keyed by lesson id (m1, m2 ...).
  The training page plays each one in its lesson (and 'welcome' on the welcome page) as a short animated video: the practice camera
  moves while an on-screen Xbox controller shows which stick or button is being used.

  Narration: the page reads each caption aloud with the device's own voice (a speaker button turns
  it off), and waits at the end of a step until the voice has finished. Write captions to be heard.

  Nothing here is recorded. The page drives the practice camera with these inputs through the
  same stick feel as LW Broadcaster, so the video always matches the real controller layout.

  A walkthrough is { title, steps: [...] }. Each step shows one caption and may do one move.
    say     The caption (keep it short: one or two sentences). {down} and {up} name the stick
            direction for a tilt, and swap when the volunteer has turned on Invert tilt.
    hold    Seconds to stay on the step at least (default: long enough to read the caption).
    camera  Jump straight to a shot: { pan, tilt, zoom } in degrees and zoom times (1 = wide).
    pastor  Where the pastor is: { x, face } (face -1 looks left, 0 at the room, 1 looks right).
    aim     Drive the camera until it gets there. Any of:
              pan, tilt    camera angle in degrees
              fx           where the pastor's head sits across the frame (0 left edge, 1 right edge)
              room         headroom as a share of the frame height (0.12 is good)
              ratio        frame height divided by the pastor's height (0.6 is waist-up)
    stick   How far the left stick is pushed for an aim, 0 to 1 (default 0.45).
    rt, lt  How hard the zoom trigger is squeezed for an aim on ratio, 0 to 1.
    rb      true holds RB (precision: slower, finer moves).
    press   Buttons to show pressed for the step, e.g. ['View', 'B'].
    show    Overlays on the picture: 'headroom' (labeled bracket over the head),
            'thirds' (gold thirds lines and an eye-line ring), 'track' (auto-tracking boxes),
            'speed' (the max speed tag).
    does    What the pressed buttons do, shown beside them, e.g. 'recall preset 2'.
    cam     Switch to camera 0, 1 or 2 (Camera 1, 2, 3). Each camera keeps its own position.
    live    true puts the camera on screen on program (red ON AIR frame), false takes it off,
            or a number puts that camera on program.
    speed   Max speed, 0.1 to 1 (the D-pad up and down setting; LW Broadcaster starts at 0.7).
    glide   Move by itself to a shot, like a preset recall or home: same fields as aim.
    walk    The pastor walks: { to, speed, fx }. With fx the stick follows him, keeping his
            head at fx across the frame; with tracking on, the camera follows by itself.
    tracking  true or false: auto-tracking on (the camera follows without the stick).
    aim/glide/camera also take who: 'leader', 'keys' or 'drums' to frame someone other than
    the pastor.
*/
window.PTZ_WALKTHROUGHS = {
  welcome: {
    title: 'Watch: how this course works',
    steps: [
      { say: 'Welcome to camera training for Living Word\'s live stream. This is our sanctuary, as seen by one of our PTZ cameras.', cam: 0, camera: { pan: 0, tilt: 0, zoom: 1 }, hold: 6 },
      { say: 'The course has eight lessons. The first half is camera craft: shot sizes, headroom, framing and smooth moves.', aim: { ratio: 0.6, fx: 0.5, room: 0.12 }, rt: 0.6, show: ['headroom'] },
      { say: 'The second half is running LW Broadcaster and your camera during a real Sunday stream.', live: true, hold: 5.5 },
      { say: 'You practice with an Xbox controller, just like in the booth. The left stick moves the camera, and the triggers zoom.', live: false, aim: { ratio: 1.3, fx: 0.5, room: 0.12 }, lt: 0.6 },
      { say: 'No controller? The Practice tab also has touch controls and keyboard keys.', aim: { fx: 0.4, room: 0.12 }, stick: 0.4 },
      { say: 'Each lesson starts with a short video like this one. The videos introduce the ideas, but they don\'t cover everything.', hold: 6 },
      { say: 'So read the whole lesson below the video. The quiz asks about all of it.', hold: 5 },
      { say: 'After a lesson, take its quiz. Score 80 percent to open the next lesson. You can retake a quiz any time.', hold: 6 },
      { say: 'Practice is required. Some lessons have a drill on the practice camera, and you need at least a bronze medal to keep going.', aim: { ratio: 0.6, fx: 0.5, room: 0.12 }, rt: 0.6, show: ['thirds'] },
      { say: 'Quizzes and drills earn XP. You level up from Trainee toward Broadcast pro, and the leaderboard shows everyone\'s nickname, level and XP.', hold: 7 },
      { say: 'Your progress is saved to your account, so you can pick up on any device.', hold: 4.5 },
      { say: 'When you finish, the Toolkit tab stays with you in the booth. Ready? Open lesson one.', glide: { pan: 0, tilt: 0, zoom: 1 }, hold: 5 },
    ],
  },
  m1: {
    title: 'Watch: program, preview and your camera',
    steps: [
      { say: 'This is Camera 1, the wide shot of the room. The red frame means it\'s on program: everyone on YouTube sees it right now.', cam: 0, camera: { pan: 0, tilt: 0, zoom: 1 }, live: 0, hold: 6 },
      { say: 'Press D-pad right to pick your camera. Camera 2 isn\'t red, so it isn\'t live. This is where you work.', cam: 1, press: ['D-pad right'], does: 'next camera', camera: { pan: 22, tilt: 0, zoom: 1.2 } },
      { say: 'Build a shot while you\'re off air. Gently aim at the pastor…', aim: { fx: 0.5, room: 0.35 }, stick: 0.4 },
      { say: '…and squeeze RT to zoom to waist-up. Nobody watching sees this.', aim: { ratio: 0.6, fx: 0.5, room: 0.12 }, rt: 0.7 },
      { say: 'Your shot is ready. Tell the director. Now the director cuts to your camera, and it turns red.', live: true, hold: 5.5 },
      { say: 'You\'re live. Hands off the stick unless the director asks for a slow move. Anything you do now, the whole audience sees.', hold: 6 },
      { say: 'Good camera work is invisible: people notice the message, not the camera.', hold: 4 },
    ],
  },
  m2: {
    title: 'Watch: the six shot sizes',
    steps: [
      { say: 'Camera 2, wide: the whole stage. It shows where we are, and it\'s the safe shot when anything goes wrong.', cam: 1, camera: { pan: 22, tilt: 0, zoom: 1 }, hold: 6 },
      { say: 'Aim at the pastor, then squeeze RT. Watch the shot name in the corner change.', aim: { fx: 0.5, room: 0.3 }, stick: 0.4 },
      { say: 'Feet-up: the whole person, head to toe. Good when someone moves across the stage.', aim: { ratio: 1.5, fx: 0.5, room: 0.12 }, rt: 0.6, hold: 5 },
      { say: 'Knees-up: a little tighter, still easy to follow a speaker who paces.', aim: { ratio: 0.9, fx: 0.5, room: 0.12 }, rt: 0.5, hold: 4.5 },
      { say: 'Waist-up: our standard shot for the preacher and worship leaders. When in doubt, go waist-up and centered.', aim: { ratio: 0.6, fx: 0.5, room: 0.12 }, rt: 0.5, show: ['headroom'], hold: 6 },
      { say: 'Elbows-up: tight and personal, for quiet or important moments.', aim: { ratio: 0.36, fx: 0.5, room: 0.09 }, rt: 0.45, hold: 4.5 },
      { say: 'Side profile: he turns, and we frame him off to one side, with room where he\'s looking.', pastor: { x: -4, face: 1 }, aim: { ratio: 0.55, fx: 0.36, room: 0.11 }, lt: 0.5, stick: 0.35, show: ['thirds'], hold: 5 },
      { say: 'Squeeze LT to zoom back out to wide. Then try every size yourself on the practice camera.', pastor: { x: -4, face: 0 }, aim: { zoom: 1 }, lt: 0.8, hold: 5 },
    ],
  },
  m4: {
    title: 'Watch: smooth moves, pushes and following',
    steps: [
      { say: 'Camera 1, wide. A good live zoom is so slow viewers barely notice it.', cam: 0, camera: { pan: -3, tilt: -3, zoom: 1 }, pastor: { x: -4, face: 0 }, hold: 4.5 },
      { say: 'Slow push-in: a very light squeeze on RT. Start slow, keep it steady.', aim: { ratio: 0.6, fx: 0.5, room: 0.12 }, rt: 0.35, hold: 6 },
      { say: 'One move at a time: zoom, or pan, but not both at once while you\'re live.', hold: 4 },
      { say: 'Slow pull-out with LT, back to a wider shot that shows more of the stage.', aim: { ratio: 1.4, fx: 0.5, room: 0.12 }, lt: 0.4 },
      { say: 'Now he starts walking. Lead him, don\'t chase him: keep space ahead of him in the frame.', walk: { to: 6, speed: 1.1, fx: 0.38 }, stick: 0.5 },
      { say: 'He stops, so you stop. Smooth and steady beats quick jabs.', pastor: { face: 0 }, hold: 4 },
      { say: 'He walks back the other way. Ease into the move again, with room ahead of him.', walk: { to: -10, speed: 1.1, fx: 0.62 }, stick: 0.5 },
      { say: 'If he moves a lot, stay wider, so small moves don\'t need the camera at all. Try the follow drill next.', pastor: { face: 0 }, hold: 5 },
    ],
  },
  m5: {
    title: 'Watch: picking a camera in LW Broadcaster',
    steps: [
      { say: 'Camera 1 is on program, with the red ON AIR frame. LW Broadcaster shows the same red on its camera button.', cam: 0, camera: { pan: 0, tilt: 0, zoom: 1 }, live: 0, hold: 6 },
      { say: 'Before you touch the stick, check which camera you\'re driving. Press D-pad right for the next one.', cam: 1, press: ['D-pad right'], does: 'next camera', camera: { pan: 22, tilt: 0, zoom: 1.2 }, hold: 5.5 },
      { say: 'Camera 2. Not red, so it\'s safe to move. Press B to recall preset 2, a shot a lead saved.', press: ['B'], does: 'recall preset 2', glide: { ratio: 0.6, fx: 0.5, room: 0.12 } },
      { say: 'D-pad right again picks Camera 3.', cam: 2, press: ['D-pad right'], does: 'next camera', camera: { pan: -26, tilt: 0, zoom: 1.2 }, hold: 4 },
      { say: 'Press X for preset 3. Recalling presets is fine for everyone.', press: ['X'], does: 'recall preset 3', glide: { who: 'leader', ratio: 0.65, fx: 0.5, room: 0.12 } },
      { say: 'Saving one is View plus a preset button. On controller 1 that overwrites the lead\'s shot, so leave it to leads. As a second operator you\'ll get your own set in Module 7.', press: ['View', 'B'], does: 'save preset 2 (controller 1: leads only)', hold: 7 },
    ],
  },
  m6: {
    title: 'Watch: every control on the Xbox controller',
    steps: [
      { say: 'Camera 2. The left stick pans and tilts. A harder push moves faster, so keep it light.', cam: 1, camera: { pan: 22, tilt: 0, zoom: 1.2 }, aim: { fx: 0.5, room: 0.3 }, stick: 0.45 },
      { say: 'RT zooms in. How hard you squeeze sets the speed.', aim: { ratio: 0.9, fx: 0.5, room: 0.12 }, rt: 0.6 },
      { say: 'LT zooms out.', aim: { ratio: 1.3, fx: 0.5, room: 0.12 }, lt: 0.6 },
      { say: 'D-pad down lowers the max speed. Lower it for live work.', press: ['D-pad down'], does: 'slower max speed', speed: 0.5, show: ['speed'], hold: 4.5 },
      { say: 'Hold RB for precision: slow, fine moves. Use it for every move on a live camera.', aim: { ratio: 0.6, fx: 0.5, room: 0.12 }, rt: 0.6, rb: true, show: ['speed'] },
      { say: 'D-pad left and right pick the camera. Always check which one is highlighted before you move.', cam: 0, press: ['D-pad left'], does: 'previous camera', camera: { pan: 0, tilt: 0, zoom: 1 }, hold: 5 },
      { say: 'B, X and Y recall presets 2, 3 and 4. Hold RB and press A for preset 1.', press: ['Y'], does: 'recall preset 4', glide: { who: 'leader', ratio: 0.6, fx: 0.5, room: 0.12 } },
      { say: 'Hold View and Menu to send the camera home.', press: ['View', 'Menu'], does: 'home', glide: { pan: 0, tilt: 0, zoom: 1 } },
      { say: 'A on its own starts auto-tracking, which you\'ll learn in module 8. The left stick click switches focus.', hold: 5.5 },
    ],
  },
  m7: {
    title: 'Watch: running your camera during the stream',
    steps: [
      { say: 'In camera operator mode, you move your camera and nothing else. Camera 3 is yours. Camera 1 is live.', cam: 2, live: 0, camera: { pan: -26, tilt: 0, zoom: 1.2 }, speed: 0.5, hold: 6 },
      { say: 'While you\'re not live, line up your next shot. Precision on, light hands.', aim: { who: 'leader', ratio: 0.65, fx: 0.5, room: 0.12 }, rt: 1, rb: true, stick: 0.9 },
      { say: 'Shot ready. Tell the director. The director cuts, and your camera turns red.', live: true, hold: 5.5 },
      { say: 'You\'re live. Don\'t move unless the director asks. LW Broadcaster may slow or block your moves, but that\'s a safety net, not permission.', hold: 7 },
      { say: 'The director asks for a slow push. Hold RB and barely squeeze RT.', aim: { who: 'leader', ratio: 0.45, fx: 0.5, room: 0.1 }, rt: 0.35, rb: true },
      { say: 'The director cuts away. You\'re off air, so line up the next shot.', live: 0, hold: 4.5 },
      { say: 'Watch LW Broadcaster and the TriCaster, not YouTube on your phone. The stream runs 10 to 30 seconds behind.', hold: 6 },
      { say: 'After the stream, hold View and Menu to send your cameras home.', press: ['View', 'Menu'], does: 'home', glide: { pan: -26, tilt: 0, zoom: 1.2 } },
    ],
  },
  m8: {
    title: 'Watch: auto-tracking and staying calm',
    steps: [
      { say: 'Camera 1 on the pastor, knees-up. Press A once for the tracking preview. Nothing moves yet.', cam: 0, camera: { ratio: 0.9, fx: 0.5, room: 0.12 }, pastor: { x: -4, face: 0 }, press: ['A'], does: 'tracking preview', show: ['track'], hold: 6 },
      { say: 'The green box is the comfort zone, where he\'s kept. The red box is the person it will follow.', show: ['track'], hold: 5 },
      { say: 'Press A again to go live. LW Broadcaster locks on, and the camera follows him by itself.', press: ['A'], does: 'start tracking', tracking: true, hold: 4.5 },
      { say: 'He walks, and the camera keeps him in the comfort zone. Your hands stay off the stick.', walk: { to: 6, speed: 1.1, fx: 0.5 } },
      { say: 'Move the left stick any time to take over. Let go and tracking picks up again.', aim: { fx: 0.4 }, stick: 0.35, pastor: { face: 0 } },
      { say: 'Press the right stick to turn tracking off.', press: ['Right stick click'], does: 'tracking off', tracking: false, pastor: { face: 0 }, hold: 4 },
      { say: 'Something goes wrong? Stay calm. Recall a preset to get back to a known shot.', press: ['B'], does: 'recall preset 2', glide: { ratio: 1.5, fx: 0.5, room: 0.12 } },
      { say: 'Say what happened, go to the safe shot, fix it off program, and tell your lead afterward.', hold: 5.5 },
    ],
  },
  m3: {
    title: 'Watch: headroom and the rule of thirds',
    steps: [
      { say: 'This is Camera 1, wide. The pastor is at the pulpit. Let\'s build a waist-up shot with good headroom.', camera: { pan: 0, tilt: 0, zoom: 1 }, pastor: { x: -4, face: 0 }, hold: 4.5 },
      { say: 'Aim first. Push the left stick gently {down} and a little left, toward him.', aim: { pan: -4, tilt: -2.8 }, stick: 0.4 },
      { say: 'Now squeeze RT to zoom in. A light squeeze gives a slow, smooth zoom.', aim: { ratio: 0.6 }, rt: 0.75 },
      { say: 'That\'s waist-up, but look at all the space above his head. Too much headroom makes him look like he\'s sinking.', show: ['headroom'], hold: 5 },
      { say: 'Push the stick {down} to tilt down. Without precision, it\'s easy to go too far…', aim: { room: -0.08 }, stick: 0.25, show: ['headroom'] },
      { say: 'Now the top of his head is cut off. That\'s worse.', show: ['headroom'], hold: 3.5 },
      { say: 'Hold RB for precision, then nudge the stick {up}. Small, slow moves.', aim: { room: 0.11 }, stick: 0.3, rb: true, show: ['headroom'] },
      { say: 'Good headroom: a little space above his head, and his eyes near the top third line.', show: ['headroom', 'thirds'], hold: 5 },
      { say: 'Now he turns to talk to the right side of the room.', pastor: { x: -4, face: 1 }, show: ['thirds'], hold: 3.5 },
      { say: 'Give him looking room. Keep RB held and push the stick right to pan, until he sits on the left third line.', aim: { fx: 0.34 }, stick: 0.3, rb: true, show: ['thirds'] },
      { say: 'That\'s the rule of thirds: eyes near the top line, head on a side line, open space where he\'s looking.', show: ['thirds', 'headroom'], hold: 5.5 },
      { say: 'Your turn. Try the headroom and rule of thirds drills below.', hold: 3.5 },
    ],
  },
};
