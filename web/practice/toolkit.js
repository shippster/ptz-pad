// Camera volunteer toolkit: quick-reference cards for the booth.
// Matches LW Broadcaster 1.24.0. Owned by the course thread; the page code only reads it.
// Body format: plain text, blank-line paragraphs, '- ' bullets, **bold** only.
window.PTZ_TOOLKIT = [
  {
    id: 'shot-sizes',
    title: 'Shot size cheat sheet',
    body: `- **Wide:** whole stage or room. Openings, closings and the safe shot.
- **Feet-up:** whole person. Someone moving across the stage.
- **Knees-up:** a speaker who paces.
- **Waist-up:** the standard for the preacher and worship leaders.
- **Elbows-up:** quiet, emotional or important moments.
- **Side profile:** an angled shot on the rule of thirds, for variety.

**When in doubt: waist-up and centered.**`
  },
  {
    id: 'framing',
    title: 'Framing checklist',
    body: `- **Headroom:** about a hand's height above the head. Never cut the top of the head.
- **Eyes** on the top third line.
- **Looking room:** more space on the side the person faces or walks toward.
- **Rule of thirds** for side profiles: person on a vertical line, space on the open side.
- Don't cut people off at a joint (ankles, knees, wrists).
- Nothing blocking the face: mic stands, music stands.
- Wide shots: keep the horizon level.
- During songs with lyrics on, keep faces and instruments out of the **lower-right corner**: the lyrics box covers it. Overlays (logo, song words, slides) are added by the director; frame around them, don't worry about them.`
  },
  {
    id: 'smooth-moves',
    title: 'Smooth-move rules',
    body: `- **Never move a camera that's on program** (red) unless the director asks.
- **Hold RB** (precision mode) for any live move.
- **Light pressure** on the stick and triggers.
- **Start slow, end slow**, steady speed in between.
- **One move at a time** while live: pan or zoom, not both.
- **Lead, don't chase** someone who's walking; go wider if they move a lot.
- Zoom with a reason: a slow push-in for a key moment, a slow pull-out to end a song.`
  },
  {
    id: 'camera-map',
    title: 'Camera and preset map',
    body: `We have **5 PTZ cameras**, all feeding the TriCaster TC1. **Cameras 1 and 2** are controlled over VISCA; **Cameras 3, 4 and 5** over NDI. LW Broadcaster shows **nine sources**; only 1 to 5 are cameras. The rest belong to the director:

- **6 - WordStation:** song words and slides.
- **7 - Pulpit:** a director's source.
- **8 - DSK 2:** the TriCaster's key 2, the bottom-right picture-in-picture for scripture words or sermon slides. Selected like a camera; **Menu** turns it on or off.
- **9th source:** other media from the director's station.

Ask your director what each director's source shows on a given Sunday.

When a director's source is live, no camera is on program: a good moment to reframe.

From one multiview photo (confirm with your lead):

- **Camera 1:** full stage, band and worship team, from the back of the room. Also used to auto-track the preacher.
- **Camera 2:** close on the drummer (a Vaddio RoboSHOT 40 UHD).
- **Camera 3:** worship leader and singers, waist-up.
- **Camera 4:** high, wide view of the whole sanctuary.
- **Camera 5:** side angle on a guitar player.

**Pending:** what presets 1 to 8 show on each will be added from Micah's booth walkthrough. Until then, ask your lead.

Preset buttons: **RB + A** = 1, **B** = 2, **X** = 3, **Y** = 4, **LB + A / B / X / Y** = 5 to 8. With two controllers, controller 2's same buttons recall its own presets 9 to 16.`
  },
  {
    id: 'ptz-pad-screen',
    title: 'LW Broadcaster screen guide',
    body: `- **Top:** the four setups (1. Director, 2. One camera operator, 3. Two camera operators, 4. Director + camera operator), the version number, Check for updates, and **Camera training**, which opens this course (it never touches the real cameras).
- **Camera list:** red = live on program, green = on preview. Your camera gets an ON AIR frame when live.
- **Main monitor:** the selected camera's picture; also shows auto-tracking boxes.
- **Presets panel:** saved shots for the selected camera.
- **Lens and position:** where the camera points and its zoom.
- **Auto-tracking panel:** Lock, Wide / Medium / Close, Fine tune.
- **TriCaster panel:** preview, cut, auto and GO LIVE (director only).
- **Command log:** what LW Broadcaster is sending; check it when something isn't working.

- **Controller 2 bar** (setups 3 and 4): Swap 1 and 2, Make controller 2 the director, and which presets and Invert tilt controller 2 uses.

**Leads only:** camera settings, Feel and connection, Tracking PID control, TriCaster setup, saving presets 1 to 8, Update now. Controller 2 saves its own presets 9 to 16.

A labeled screenshot will be added from the booth walkthrough.`
  },
  {
    id: 'multiview',
    title: 'Reading the multiview',
    body: `- **Top left, green: PREVIEW** (next shot). **Top right, red: PROGRAM** (live on YouTube).
- Label under each big window names the camera: "PREVIEW [3 - Camera 3]", "PROGRAM [1 - Camera 1]".
- **Middle row:** Cameras 1 to 4. **Bottom row:** Camera 5, WordStation (lyrics), M/E 2, clock.
- Small boxes carry the same colors: **red = live, green = next.**
- Watch **your** camera's box while you move it.
- **Red on your box:** hands still. **Green:** get the shot framed and steady now.`
  },
  {
    id: 'camera-types',
    title: 'Our cameras: VISCA, NDI and models',
    body: `- **VISCA (over IP):** a command language for PTZ cameras. Carries **instructions only** over the network; the picture goes on a separate video cable.
- **NDI:** sends **picture, sound and control together** over one network cable.
- **Cameras 1 and 2:** Vaddio RoboSHOT 40 UHD, VISCA over IP. 4K, 20x optical zoom, up to 30x at 4K and 40x at HD.
- **Cameras 3, 4 and 5:** Vaddio RoboSHOT 30E NDI, NDI. HD 1080p60, 20x optical zoom plus 10x image zoom.
- **VISCA camera won't move but the picture is fine:** command link problem. Tell your lead.
- **NDI camera loses picture and control together:** network problem. Tell your lead.
- Zoomed in tight? Hold **RB** for precision: small pushes make big moves.`
  },
  {
    id: 'tc1',
    title: 'TriCaster TC1 at a glance',
    body: `- The TriCaster TC1 is our video switcher. Its control deck (the large lit-up panel of buttons and T-bar) is at the **director's** desk, with the Vaddio joystick in front of it. It takes all 5 cameras and sends one, the **program** shot, to YouTube.
- **Program** = live. **Preview** = lined up next.
- Camera operators don't need to touch the TriCaster: LW Broadcaster shows its tally.
- The director can switch from LW Broadcaster (LB + D-pad) or the TriCaster itself.
- **DSK 2 (director):** source 8 in LW Broadcaster: a picture-in-picture box in the **bottom right-hand corner** of program, used for scripture words or the preacher's PowerPoint slides. Select it like a camera and press **Menu** to turn it on or off. Camera operators: when it's on, keep faces and hands out of that corner.
- **The stream (director):** click **STREAM** at the top of the TriCaster screen to start; it turns **blue** with a running timer. Click it again to stop at the end. The gear next to it is stream setup, for leads.
- **Leads only:** everything else on the TriCaster.

A labeled screenshot will be added from the booth walkthrough.`
  },
  {
    id: 'connect-controller',
    title: 'Connect a controller (phone or laptop)',
    body: `Practice works best with a real Xbox controller, just like in the booth. Connect it before you start. No controller? You can still practice with the on-screen controls or the keyboard.

**Phone or tablet: Bluetooth (recommended)**

- Turn the controller on with the **Xbox button**.
- Hold the small **pair button** on top (next to the charging port) until the Xbox light flashes fast.
- On your phone, open **Settings, then Bluetooth**, and tap the controller when it appears.
- iPhone or iPad: [Apple's guide](https://support.apple.com/111101)
- Android: [Android's Bluetooth guide](https://support.google.com/android/answer/9075925)

**Phone or tablet: USB-C cable**

- Plug the controller into your phone's USB-C port with a USB-C cable (or a USB-C adapter for an older cable).
- Many Android phones pick it up right away. iPhones and iPads might not: Microsoft and Apple only officially support **Bluetooth** for Xbox controllers on phones and tablets ([Xbox support](https://support.xbox.com/en-US/help/hardware-network/accessories/xbox-controller-functionality-operating-systems)). If the cable doesn't work, use Bluetooth.

**Laptop**

- **USB cable:** plug it in. Windows laptops support this officially.
- **Bluetooth:** pair it the same way as a phone, in your laptop's Bluetooth settings.

**Check it works:** open the Practice camera and push the left stick. If the camera moves, you're ready. If not, press any button on the controller, then reload the page.`
  },
  {
    id: 'controller-map',
    title: 'Xbox controller map',
    body: `**Move**
- **Left stick:** pan and tilt (harder = faster)
- **RT / LT:** zoom in / out (pressure = speed)
- **Right stick up / down:** zoom (when not auto-tracking)
- **Hold RB:** precision mode
- **D-pad up / down:** raise / lower max speed

**Cameras and presets**
- **D-pad left / right:** previous / next camera
- **B, X, Y:** presets 2, 3, 4
- **RB + A:** preset 1
- **LB + A, B, X, Y:** presets 5 to 8
- **View + Menu:** home
- **Left stick click:** auto / manual focus
- **Hold View + preset:** save preset (controller 1's presets 1 to 8: leads only; controller 2 saves its own 9 to 16)

**Auto-tracking**
- **A:** tracking preview, then A again to go live
- **Right stick click:** tracking off
- **Right stick (while tracking):** move the comfort zone

**Director only**
- **LB + D-pad up:** preview
- **LB + D-pad down:** cut
- **LB + D-pad right:** auto transition
- **Menu:** go live
- **LB + D-pad left (setup 4):** preview controller 2's camera
- **D-pad left / right onto controller 2's camera (setup 4):** take it over; controller 2 pauses until the director moves on
- **Hold View + LB + RB (setup 4):** make this controller the director

**DSK 2 (director):** source 8. Select it like a camera, then **Menu** turns key 2 on / off. Shortcut from any camera: Xbox button, or LB + RB. It's the bottom-right picture-in-picture for scripture words or the preacher's slides.

**No controller:** W A S D move, E / Q zoom, 1 to 8 presets, H home, [ ] switch camera.`
  },
  {
    id: 'second-operator',
    title: 'Second camera operator: your own presets',
    body: `With two controllers (setups 3 and 4):

- **Controller 1:** presets 1 to 8, the lead's shared shots.
- **Controller 2:** its own presets 9 to 16 on every camera, same buttons (B, X, Y, RB + A, LB + A / B / X / Y).

**Controller 2 may:**
- Save its own shots: frame, then **hold View + the preset button**.
- Build its set at rehearsal, off program; it starts empty. Try B wide, X medium, Y close.
- Reframe and re-save its own presets.
- Ask a lead for its own **Invert tilt** (Feel and connection, Each controller's own settings).

**Not controller 2's:** presets 1 to 8 and the settings panels. If a lead sets Controller 2's Presets to **Set 1**, it shares controller 1's shots: recall only.

**Swap 1 and 2** and **Make controller 2 the director** move each person's presets, Invert tilt and max speed with their controller.

**Director takes your camera (setup 4):** controller 2 buzzes and pauses; the bar says **Director has it**. Let go. It's yours again when the director moves on, or press D-pad left / right to pick another camera.`
  },
  {
    id: 'checklist',
    title: 'Pre-stream and shutdown checklist',
    body: `**Before the stream**
- Cameras and TriCaster on.
- Open LW Broadcaster and pick the setup for your role.
- Check the three status lights at the top of LW Broadcaster are green: controller connected, TriCaster connected, bridge ready.
- Press a button on each controller.
- Move each of your cameras a little and recall a preset.
- Check tally: live is red, preview is green.
- Recall your starting preset.
- Controller 2 (two operators): your own presets 9 to 16 are saved on each camera you'll use.
- Lower max speed (D-pad down) for live work.

**After the stream**
- Send your cameras home (View + Menu).
- Close LW Broadcaster if your lead asks.
- Controllers on their chargers.
- Tell your lead about any problems.

Steps specific to our booth will be added from the walkthrough.`
  },
  {
    id: 'troubleshooting',
    title: 'When things go wrong',
    body: `- **Controller not responding:** check battery or cable, press a button to reconnect. Use the keyboard meanwhile.
- **Camera won't move:** tell the director to cut away; a lead checks the camera.
- **Moved the wrong camera:** stop, check the selected camera, recall its preset.
- **Tracking on the wrong person:** click the right person in the monitor, or press L to unlock.
- **Shot drifted or soft while live:** tell the director first, then fix it.
- **Xbox button opens Game Bar:** use LB + RB for DSK 2.
- **Wrong controller is the director (setup 4):** click **Make controller 2 the director**, or hold **View** + press **LB + RB** on the controller that should direct (long buzz). Cameras stay put.
- **Camera moving on its own:** the director may be driving it from the Vaddio joystick. Let go, don't fight it, and ask.
- **Not sure:** ask the director for the wide safe shot.
- **If all else fails:** tell the director, then close LW Broadcaster and open it again. This does **not** stop the stream or affect the TC1; cameras just can't move until it's back.

Stay calm. Viewers forgive a cut to wide; they notice panic.`
  },
  {
    id: 'glossary',
    title: 'Glossary',
    body: `- **PTZ:** pan, tilt, zoom. A camera moved by remote.
- **Pan / tilt / zoom:** turn left-right / tip up-down / move in or out.
- **Program:** the live shot viewers see.
- **Preview:** the shot lined up next.
- **Tally:** the red (live) and green (preview) indicators.
- **Preset:** a saved camera position and zoom.
- **Safe shot:** a wide shot the director can always go to.
- **Headroom:** space above the head.
- **Looking room:** space on the side a person faces.
- **Rule of thirds:** placing people on lines that divide the frame into thirds.
- **Cut / auto transition:** an instant switch / a short fade.
- **Auto-tracking:** LW Broadcaster following a speaker on its own.
- **Comfort zone:** where auto-tracking keeps the speaker in the frame.
- **VISCA:** a command language that tells PTZ cameras how to move. **VISCA over IP** sends it over the network.
- **NDI:** a way to send video, sound and camera control together over the network.
- **TriCaster TC1:** our video switcher.
- **LW Broadcaster:** our app for driving cameras with Xbox controllers.`
  }
];
