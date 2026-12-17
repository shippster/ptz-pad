/*
  Video walkthroughs for the camera course: window.PTZ_WALKTHROUGHS, keyed by lesson id (m1, m2 ...).
  The training page plays each one in its lesson as a short animated video: the practice camera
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
            'thirds' (gold thirds lines and an eye-line dot).
*/
window.PTZ_WALKTHROUGHS = {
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
