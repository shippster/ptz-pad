// Camera volunteer course: lesson text for the training page's Lessons tab.
// Matches LW Broadcaster 1.24.0. Owned by the course thread; the page code only reads it.
// Body format: plain text, blank-line paragraphs, '- ' bullets, **bold** only.
window.PTZ_LESSONS = [
  {
    id: 'm1',
    title: 'Your role on a live stream',
    minutes: 15,
    parts: [
      {
        title: 'Who is watching',
        body: `Every Sunday, people watch our service on YouTube who can't be in the room. Some are members who are sick, traveling or caring for someone at home. Some are checking out Living Word before they ever walk through the doors.

**Every time we go live, our work reaches about 300 to 400 screens on a Sunday and 200 to 300 on a Wednesday, and each screen may have a whole family watching.**

For them, the stream **is** the service. What you put on screen decides whether they feel like they're sitting in the room or watching a security camera.

- Good camera work is invisible: people notice the message, not the camera.
- Bad camera work is distracting: jerky moves, cut-off heads and wrong shots pull people out of worship.`
      },
      {
        title: 'Camera operator and director',
        body: `Two jobs work together on every stream.

- **Camera operator:** builds a good shot on their camera and keeps it steady.
- **Director:** decides which camera goes live and when to switch.

Sometimes one person does both. Either way, the camera operator's job is to always have a usable shot ready, and the director's job is to choose the right one at the right moment.`
      },
      {
        title: 'Program and preview',
        body: `Two words you'll hear all the time:

- **Program** is the shot that is live right now. Everyone watching on YouTube sees it.
- **Preview** is the shot lined up next. Only the booth sees it.

In LW Broadcaster, the camera buttons show this with color: **red means live on program, green means on preview.** When your camera is live, it also gets an ON AIR frame and your controller gives a short double rumble.

The golden rule: **anything you do to a camera on program, the whole audience sees.** Set up shots while you're not live.`
      },
      {
        title: 'Shots with a purpose',
        body: `Every shot should answer one question: where should the viewer be looking right now?

- During a song, that might be the worship leader, the band or the room singing together.
- During the sermon, it's almost always the preacher.
- During a baptism or prayer, it's the moment itself.

If you can't say why a shot matters, it probably isn't the right shot.`
      }
    ],
    task: 'Watch 10 minutes of a past service on our YouTube channel. Write down three shots that helped you focus and one that pulled you out.',
    check: 'Module 1 quiz on the Quizzes tab.'
  },
  {
    id: 'm2',
    title: 'Shot sizes',
    minutes: 25,
    parts: [
      {
        title: 'Why shot size matters',
        body: `A shot's size is how much of a person fills the frame. Wider shots show context and movement. Tighter shots show emotion and detail. A good stream mixes them on purpose.

We name shot sizes by where the bottom of the frame cuts the person. Learn these six names: the director will use them.`
      },
      {
        title: 'The six shots',
        body: `- **Wide (establishing):** the whole stage or room. Shows where we are. It's also the **safe shot**: when anything goes wrong, the director can always go wide.
- **Feet-up:** the whole person, head to toe. Best for someone moving across the stage.
- **Knees-up:** a little tighter. Still easy to follow a speaker who paces.
- **Waist-up:** our standard shot for worship leaders and the preacher. Close enough to see faces, wide enough to see gestures.
- **Elbows-up:** tight and personal. For quiet, emotional or important moments.
- **Side profile:** the person from an angle, framed off to one side. Adds variety, especially during worship.`
      },
      {
        title: 'Which shot when',
        body: `- Opening and closing a segment: **wide**.
- Preacher standing still: **waist-up**.
- Preacher walking a lot: **knees-up** or **feet-up**, so you aren't chasing them.
- A key sermon point or a quiet song: a slow move toward **elbows-up**.
- Full band song: mix **wide**, **waist-up** on the leader and **side profiles** of players.

When in doubt, go **waist-up and centered**. It's never wrong.`
      },
      {
        title: 'Our cameras',
        body: `We run five PTZ cameras (pan, tilt, zoom), moved by remote from LW Broadcaster. Two are controlled over VISCA and three over NDI; you don't need to know the difference to run them.

Each camera has saved **presets**: shots a lead has set up, like "pulpit waist-up" or "full stage wide". Your lead will show you which camera covers what and what each preset is. The Camera and preset map card in the toolkit lists them.`
      }
    ],
    task: 'At a rehearsal, build each of the six shot sizes on one camera and take a screenshot of each.',
    check: 'Module 2 quiz on the Quizzes tab.'
  },
  {
    id: 'm3',
    title: 'Framing: headroom, looking room, rule of thirds',
    minutes: 25,
    parts: [
      {
        title: 'Headroom',
        body: `Headroom is the space between the top of someone's head and the top of the frame.

- **Too much:** the person looks like they're sinking out of the shot.
- **Too little (or none):** the top of their head is cut off and the shot feels cramped.

**Quick test:** imagine the person resting their hand flat on top of their head. Leave about that much space.

As you zoom in, headroom shrinks. On a tight elbows-up shot, a little forehead touching the top third is fine; just never let the top of the frame land on their eyes.`
      },
      {
        title: 'Looking room',
        body: `Looking room (also called lead room) is extra space on the side a person is facing.

If the preacher turns to look stage left, shift the frame so there's more space on stage left. If you don't, they look boxed in, like they're about to walk into the edge of the screen.

The same goes for movement: if someone is walking, leave more room ahead of them than behind.`
      },
      {
        title: 'The rule of thirds',
        body: `Picture two lines across the frame and two lines down, splitting it into nine boxes.

- Put people's **eyes on the top line**.
- For side profiles and off-center shots, put the person **on one of the vertical lines**, with their looking room on the open side.

Centered shots are fine and normal for a preacher facing the room. The rule of thirds is for adding variety and making angled shots look intentional.`
      },
      {
        title: 'Common framing mistakes',
        body: `- Head cut off at the top.
- Huge empty space above the head.
- Person facing the edge of the frame with no room.
- A microphone stand or music stand right in front of the face.
- Cutting a person off at a joint (ankles, knees, wrists) instead of between joints.
- A crooked horizon on a wide shot.

When you notice one on preview, fix it. When you notice one on program, tell the director before you fix it.`
      }
    ],
    task: 'Reframe five badly framed shots at rehearsal and note what you fixed in each.',
    check: 'Module 3 quiz on the Quizzes tab.'
  },
  {
    id: 'm4',
    title: 'Moving and zooming',
    minutes: 25,
    parts: [
      {
        title: 'Pan, tilt and zoom',
        body: `- **Pan:** turn the camera left or right.
- **Tilt:** tip the camera up or down.
- **Zoom:** move in closer or out wider without moving the camera.

Each move should have a reason: following someone, revealing something, or bringing attention to a moment.`
      },
      {
        title: 'When to zoom',
        body: `Good reasons to zoom:

- A **slow push-in** during a quiet song or an important sermon point.
- A **slow pull-out** at the end of a song to show the room.
- Reframing after the person you're on changes position (do this while not live).

Bad reasons to zoom: staying busy, "making it interesting", or fixing a shot while it's on program.

A good live zoom is so slow that viewers barely notice it happening.`
      },
      {
        title: 'Smooth moves',
        body: `- **Start slow, end slow.** Ease into a move and ease out of it.
- **Keep a steady speed** in the middle. No speeding up and slowing down.
- **One move at a time** while live: pan or zoom, not both at once.
- **Light hands.** On the controller, a gentle push is almost always enough.

A rough move on preview costs nothing. A rough move on program is seen by everyone.`
      },
      {
        title: 'Following someone who moves',
        body: `When the preacher walks, **lead them, don't chase them.** Keep a bit of looking room ahead of them so they walk into the space, not out of it.

If they move around a lot, go wider (knees-up or feet-up) so small moves don't need the camera to move at all.

LW Broadcaster can also follow a speaker automatically. You'll learn auto-tracking in Module 8.`
      },
      {
        title: 'The golden rule of live cameras',
        body: `**Don't move a camera that's on program unless the director asks for a slow move.**

Check the tally before you touch the stick: red means live. If your camera turns red while you're mid-move, finish slowly and smoothly rather than stopping with a jerk.`
      }
    ],
    task: 'At rehearsal, record five 10-second moves: a pan, a tilt, a slow zoom in, a zoom out and a follow.',
    check: 'Module 4 quiz on the Quizzes tab.'
  },
  {
    id: 'm5',
    title: 'LW Broadcaster and the TriCaster',
    minutes: 25,
    parts: [
      {
        title: 'How our system fits together',
        body: `- **Five PTZ cameras** send their pictures to the **TriCaster TC1**, our video switcher.
- The **TriCaster** puts one camera on program, which goes out to the YouTube stream.
- **LW Broadcaster** is the app on the booth computer that moves the cameras. It reads your Xbox controller, and it talks to the TriCaster so it can show tally and (for the director) put shots on preview and program.

As a camera operator, LW Broadcaster and your controller are your main tools. The TriCaster's deeper settings belong to leads.`
      },
      {
        title: 'Your station',
        body: `Here's where everything sits at the camera desk, from left to right:

- **TC1 control deck** (to your left, at the director's position): the big lit-up panel of buttons, T-bar and joystick is the TriCaster's control surface. It belongs to the **director**; camera operators don't touch it.
- **Multiview monitor** (left screen): every camera at once, with preview (green) top left and program (red) top right. This is your viewfinder.
- **LW Broadcaster** (right screen): the app that moves the cameras. The camera buttons run across the top, the big pad in the middle shows your stick, and presets, lens and auto-tracking are on the right.
- **Xbox controllers** (on the desk): one for each person driving cameras. The keyboard and mouse are the backup.
- **Overhead monitor** (above the windows): a second copy of the multiview, so you can glance up at it too.

Along the top of LW Broadcaster are three status lights. Before every service, all three should be green: **controller connected**, **TriCaster connected** and **bridge ready**. If one isn't, tell your lead.`
      },
      {
        title: 'Our cameras: VISCA and NDI',
        body: `LW Broadcaster talks to our cameras in two different "languages". You'll see them in the camera list under each camera's name.

- **VISCA** is a command language for PTZ cameras, first made by Sony and now used by many brands. It only carries **instructions**: pan left, zoom in, go to preset 3. **VISCA over IP** means those instructions travel over the network. The camera's picture travels separately, on its own video cable to the TriCaster.
- **NDI** (Network Device Interface) is a way to send **video, audio and camera control together** over the network, made by NewTek, now part of Vizrt (the TriCaster company). One network cable carries the picture to the TriCaster and the commands from LW Broadcaster.

Why it matters to you: the cameras move the same either way. But when something goes wrong, the fix is different, so tell your lead which kind of camera it is.

- **VISCA camera:** picture is fine but the camera won't move? The command link has a problem.
- **NDI camera:** picture and control usually drop together, because they share one connection.

**Our two camera models**

- **Cameras 1 and 2: Vaddio RoboSHOT 40 UHD** (VISCA over IP). A 4K camera with a 20x optical zoom that reaches 30x at 4K and 40x at HD. That long reach is why Camera 1 can cover the whole stage and still get a tight shot of the preacher from the back of the room.
- **Cameras 3, 4 and 5: Vaddio RoboSHOT 30E NDI** (NDI). An HD camera (1080p at 60 frames a second) with a 20x optical zoom plus 10x more from image processing.

Both are made by Vaddio, so they look and move alike. At full zoom even a tiny stick push is a big move, so use precision mode (hold RB) whenever you're zoomed in tight.`
      },
      {
        title: 'Opening LW Broadcaster',
        body: `- Open LW Broadcaster from its icon on the booth computer.
- If Windows or macOS asks about network access, a lead will have already allowed it; if you see the question, ask a lead.
- Check every camera in the camera list answers. If one shows a problem, tell a lead before the service.
- Press any button on your Xbox controller so LW Broadcaster picks it up.`
      },
      {
        title: 'Nine sources, five cameras',
        body: `Across the top of LW Broadcaster is a row of **sources**: everything the director can put on screen. There are nine, but only five are cameras you drive, and one of them (8) is a key.

**Cameras (yours to move):**

- **1 - Camera 1** and **2 - Camera 2**: VISCA over IP
- **3 - Camera 3**, **4 - Camera 4** and **5 - Camera 5**: NDI PTZ

**Director's sources (not cameras):**

- **6 - WordStation**: song words and slides on a background
- **7 - Pulpit**: a director's source
- **8 - DSK 2**: not a picture but the TriCaster's **key 2**: the bottom-right picture-in-picture for scripture words or the preacher's slides. The director selects it like a camera and presses **Menu** to turn it on or off (Module 6).
- **9th source**: other media from the director's station (ask your director what each one shows)

The director picks these from the TC1 deck, just like a camera. They show the same red (live) and green (preview) tally, so you'll sometimes see one of them on program instead of your camera.

What this means for you:

- When a director's source is live, **no camera is on program**. That's a great moment to reset or reframe your shot.
- Pressing D-pad left or right steps through **your cameras**. Don't try to move or reframe the director's sources; they aren't cameras.
- **8 - DSK 2** has a dashed border because it isn't a camera: the sticks don't move anything while it's selected.`
      },
      {
        title: 'The four setups',
        body: `At the top of LW Broadcaster are four choices for how the controllers are used:

- **1. Director:** one controller does everything: move cameras, put shots on preview, cut and go live.
- **2. One camera operator:** one controller moves cameras only. Nothing goes to preview or program.
- **3. Two camera operators:** two controllers, each moving its own camera at the same time. Neither can switch shots.
- **4. Director + camera operator:** controller 1 directs and moves its own camera; controller 2 only moves its own camera.

Your lead will tell you which setup we're using for your role. LW Broadcaster remembers the last choice.`
      },
      {
        title: 'Reading the screen',
        body: `- **Camera buttons and tally:** red is live on program, green is on preview. The camera you're controlling has an ON AIR frame when it's live.
- **Presets panel:** the saved shots for the selected camera.
- **Controller 2 bar** (setups 3 and 4): shows which presets controller 2 uses and whether its tilt is inverted.
- **Lens and position:** where the camera is pointed and how far it's zoomed.
- **Auto-tracking panel:** used in Module 8.
- **Command log:** what LW Broadcaster has been sending. Useful when something isn't working.

Every section has a drop-down arrow on its heading if you need to open or close it.`
      },
      {
        title: 'Reading the multiview',
        body: `The big screen in the booth is the TriCaster's **multiview**: every source on one screen.

- **Top left, green border: PREVIEW.** The shot lined up next. The label underneath says which camera it is, for example "PREVIEW [3 - Camera 3]".
- **Top right, red border: PROGRAM.** What's live on YouTube right now, for example "PROGRAM [1 - Camera 1]". Lyrics show here too when they're on.
- **Middle row: Cameras 1 to 4.** **Bottom row: Camera 5, WordStation (lyrics), M/E 2 and the clock.**
- The small camera boxes get the same **red** (live) and **green** (preview) borders, so you can spot your camera's status at a glance.

How to use it:

- Find **your** camera's box and watch it while you move. That's your viewfinder.
- **Red border on your box:** you're live. Hands still unless the director asks for a slow move.
- **Green border:** you're next. Make sure the shot is framed and steady before the director takes it.
- Check your shot in the big preview window before it goes live: headroom, looking room, nothing blocking faces.`
      },
      {
        title: 'Hands off',
        body: `These belong to leads. Don't change them, even if you know how:

- Camera settings (addresses, protocols, video for auto-tracking).
- **Feel and connection** and **Tracking PID control**.
- **TriCaster setup**.
- Saving presets 1 to 8 (View + a preset button). Recalling them is fine; saving overwrites the lead's shot. The one exception: as **controller 2** in a two-controller setup, you save your own presets 9 to 16 (Module 7).
- **Update now** in the update notice. Updates are done by a lead outside of services.`
      }
    ],
    task: 'With a lead, open LW Broadcaster, choose the setup we use, connect your controller and point out tally, presets and the command log.',
    check: 'Module 5 quiz on the Quizzes tab.'
  },
  {
    id: 'm6',
    title: 'Driving with the Xbox controller',
    minutes: 30,
    parts: [
      {
        title: 'Connect a controller to practice',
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
        title: 'Moving and zooming',
        body: `- **Left stick:** pan and tilt. A harder push moves faster.
- **RT (right trigger):** zoom in. **LT (left trigger):** zoom out. How hard you squeeze sets the speed.
- **Right stick up and down:** also zooms, when the camera isn't auto-tracking.

Light pressure is your friend. Almost every live move should use a fraction of the stick's range.`
      },
      {
        title: 'Speed and precision',
        body: `- **D-pad up / down:** raise or lower the max speed. Lower it for live work.
- **Hold RB:** precision mode, for slow, fine moves. Use it for every move on a live camera.

Even in precision mode, a light push still moves the camera at its slowest speed, so you can always make small corrections.`
      },
      {
        title: 'Choosing a camera',
        body: `- **D-pad left / right:** previous or next camera.

Always check which camera is highlighted in LW Broadcaster **before** you move the stick. Moving the wrong camera, especially the live one, is the most common beginner mistake.`
      },
      {
        title: 'Presets, home and focus',
        body: `- **B, X, Y:** recall presets 2, 3 and 4.
- **Hold RB + A:** recall preset 1.
- **Hold LB + A, B, X or Y:** recall presets 5 to 8.
- **Hold View + Menu:** send the camera to its home position.
- **Left stick click:** switch between auto and manual focus.

Saving a preset is **hold View + a preset button**. On controller 1 (presets 1 to 8) that's for leads only. As controller 2 with two operators, you get your own set to save (Module 7).

Note: **A** on its own starts auto-tracking, not preset 1. You'll use it in Module 8.`
      },
      {
        title: 'DSK 2, the key, and keyboard backup',
        body: `**DSK 2** is source **8** in the row. It isn't a camera: it's the TriCaster's downstream **key 2**, which lays a box over the live picture.

- **What it shows:** at Living Word, DSK 2 is a **picture-in-picture box in the bottom right-hand corner** of the live picture, for things like the **words of a scripture reading** or the **PowerPoint slides** the preacher is using, so viewers can read along while still seeing the camera shot behind it.
- **Turning it on and off (director):** select DSK 2 **just like a camera** (D-pad left / right, or click it), then press **Menu** (Go live). It fades on; press Menu again and it fades off. The sticks do nothing while it's selected, so step back to a camera to move one.
- **Shortcut:** the **Xbox button** (or **LB + RB together**) turns DSK 2 on or off from any camera. On Windows the Xbox button sometimes opens Game Bar instead; use LB + RB.
- **Camera operators:** it's the director's key. On a camera operator's controller, Menu and the Xbox button just buzz.

**No controller?** LW Broadcaster works from the keyboard too: **W A S D** or arrows to move (Shift for full speed), **E / Q** to zoom, **1 to 8** for presets, **H** for home, **[ ]** to switch camera.`
      },
      {
        title: 'Drills',
        body: `Practice these at rehearsal (and on the Practice camera tab):

- **Hold a waist-up** on someone walking across the stage, keeping looking room ahead of them.
- **A 10-second push-in** from waist-up to elbows-up with gentle RT pressure.
- **A slow pan** across the band in precision mode (hold RB), with no stops or jerks.`
      }
    ],
    task: 'Complete the three drills at rehearsal while a lead watches.',
    check: 'Module 6 quiz on the Quizzes tab.'
  },
  {
    id: 'm7',
    title: 'Running cameras on a live YouTube stream',
    minutes: 28,
    parts: [
      {
        title: 'Before the stream',
        body: `Arrive at your call time and work through the checklist with your lead:

- Cameras and the TriCaster are powered on.
- LW Broadcaster is open and set to the setup for your role.
- Press a button on each controller so LW Broadcaster picks it up.
- Move each of your cameras a little and recall a preset to check it answers.
- Check tally: the live camera shows red and preview shows green.
- Recall the starting preset for your camera.
- Controller 2 with two operators: check your own presets (9 to 16) are saved on each camera you'll use.

The Pre-stream and shutdown checklist card has the full list.`
      },
      {
        title: 'Camera operator mode',
        body: `In the camera operator setups (2, 3 and 4 for controller 2), you move your camera and nothing else:

- Preview, cut and Go live are off. If you press them, the controller buzzes.
- Your selected camera doesn't jump when the director switches shots.
- Tally still works, so you always know when you're live.`
      },
      {
        title: 'Two controllers at once',
        body: `In setups 3 and 4, two people drive two cameras at the same time.

- **D-pad left / right** picks your camera and skips the one the other controller has. The one exception is the director in setup 4 (next point).
- If the controllers are the wrong way round, a lead clicks **Swap 1 and 2** in the Controller 2 bar. Each person's presets, Invert tilt and max speed move with their controller.
- In setup 4, the wrong controller is the director? Click **Make controller 2 the director** in the Controller 2 bar, or on the controller that should direct, hold **View** and press **LB + RB** (it buzzes long to confirm). Only the roles change: each person keeps the camera they were driving.
- In setup 4, the director can preview your camera with **LB + D-pad left**, then cut to it.
- In setup 4, the director can also **take over your camera**: their D-pad goes onto it and they get control. Your controller buzzes, your sticks and buttons pause, and the Controller 2 bar says **Director has it**. Let go and leave it to them. When the director picks another camera, it's yours again with nothing to press. If you need to keep working, press **D-pad left / right** to move to a different camera.`
      },
      {
        title: 'Your own presets as the second operator',
        body: `With two controllers (setups 3 and 4), each controller has **its own presets**, so one operator can never save over the other's shots.

- **Controller 1** uses presets **1 to 8**: the lead's shared shots.
- **Controller 2** uses presets **9 to 16**, on every camera. The buttons are the same (B, X, Y, RB + A, LB + A / B / X / Y); LW Broadcaster quietly uses 9 to 16 for you.

**What you're allowed to do as controller 2:**

- **Save your own shots.** Frame the shot, then **hold View and press a preset button**. This only changes your set; controller 1's presets can't be touched.
- **Build your set before the service.** Controller 2 starts empty. At rehearsal, on each camera you'll use, save the shots you'll need, off program. A simple pattern: **B** wide, **X** medium, **Y** close.
- **Fix a shot that drifted.** If one of your presets is a bit off, reframe and save over it. It's yours.
- **Ask for your own tilt.** Each controller has its own **Invert tilt**, so you can push up to tilt down while the other operator doesn't. A lead sets it under Feel and connection, **Each controller's own settings**.

**Still not yours:**

- Presets 1 to 8, and anything in the settings panels.
- If a lead sets Controller 2's **Presets** to **Set 1**, you're sharing controller 1's shots. Then saving would overwrite the lead's presets, so recall only.
- Swapping controllers or changing who directs takes your presets, Invert tilt and max speed with you, so you never lose your set.`
      },
      {
        title: 'When your camera is live',
        body: `When your camera is on program, LW Broadcaster slows your moves down or blocks them, depending on how a lead has set up the TriCaster. That's a safety net, not permission.

- Don't move a live camera unless the director asks.
- When you're not live, line up your next shot so the director has something ready.
- Tell the director when your shot is ready.`
      },
      {
        title: "The director's joystick",
        body: `When two camera operators are working, the director has their own camera controller: a **Vaddio joystick** on the director's desk. It can move any of our PTZ cameras, including yours.

- The numbered buttons pick a camera. The lit **red** button shows which camera the director's joystick is driving right now.
- Its screen names the selected camera, for example "Camera 2, RoboSHOT 40 UHD".
- It has its own knobs for focus, zoom and speed.

What this means for you:

- If your camera starts moving and you're not touching the stick, **the director is probably driving it**. Let go and don't fight it; two people steering one camera makes a jerky shot.
- When the director hands the camera back, recall your preset or reframe off program before you carry on.
- If you're not sure who's driving, ask.`
      },
      {
        title: 'What the director sees',
        body: `The director's desk has the **TC1 control deck** (the large lit-up panel of buttons and the T-bar), the **Vaddio joystick** in front of it, and the TriCaster's main screen above. The director works from that screen. It shows every source at once, like your multiview, but arranged differently:

- **Program** (red border, top right) is what's live, with **Preview** (green border) right underneath it.
- Every camera, the lyrics (WordStation) and the pulpit input are tiled down the left side.
- Below the pictures are rows of numbered buttons: the **PGM** row (red button = live) and the **PREV** row (green button = next).

What this means for you:

- The director chooses your shot by looking at it in the **Preview** window. If it's moving, soft or badly framed there, they'll skip it.
- A steady, well-framed shot on preview is the most useful thing you can give the director.
- The director also adds **overlays** on top of the live picture from the lit-up TC1 deck: the logo, song words and sermon slides. Each one can fill the whole screen or sit in a smaller box over your shot (picture-in-picture).
- During songs, the **lyrics box covers the lower-right corner** of the live picture. Keep faces and instruments out of that corner when lyrics are on.
- During the sermon, the director may turn on **DSK 2** (source 8): a picture-in-picture box in the **bottom right-hand corner** showing the scripture words or the preacher's slides. When it's on, frame the preacher so their face and hands stay clear of that corner (a little left of center works well).
- If a box appears over your shot, that's the director's overlay, not a problem with your camera. You don't control it; keep your shot steady and frame around it.
- When the director calls your camera ("ready Camera 3"), freeze your shot and let them take it.`
      },
      {
        title: 'Director basics',
        body: `If you're directing (setup 1, or controller 1 in setup 4):

- **Hold LB + D-pad up:** put the camera on preview.
- **Hold LB + D-pad down:** cut to it.
- **Hold LB + D-pad right:** auto transition (a short fade).
- **Menu:** go live with the selected camera.

**Starting and stopping the stream:** on the TriCaster's screen, click the **STREAM** button at the top (between EXPORT and RECORD / REPLAY) once to go live on YouTube. It turns **blue** and a timer runs under it while we're streaming. Click it once more at the end of the service to stop. Leave the gear icon next to it alone; that's stream setup, for leads.

Use mostly cuts, especially during music. Keep fades short. Know the service plan and think one shot ahead. When in doubt, go to the wide safe shot.`
      },
      {
        title: 'Stream delay and after the stream',
        body: `YouTube runs 10 to 30 seconds behind real life. **Watch LW Broadcaster and the TriCaster, not your phone**, or you'll react to things that already happened.

After the stream ends:

- Send your cameras home (View + Menu).
- Close LW Broadcaster if your lead asks you to.
- Put the controllers on their chargers.
- Tell your lead about anything that went wrong, so it gets fixed before next week.`
      }
    ],
    task: 'Walk through the full pre-stream checklist with a lead before a real service.',
    check: 'Module 7 quiz on the Quizzes tab.'
  },
  {
    id: 'm8',
    title: 'Auto-tracking and when things go wrong',
    minutes: 15,
    parts: [
      {
        title: 'Auto-tracking in two steps',
        body: `LW Broadcaster can follow a speaker on its own.

- **Press A once:** tracking preview. You see a green box (the comfort zone, where the speaker is kept) and a red box on the person it will follow. The camera doesn't move yet.
- **Press A again:** go live. LW Broadcaster locks on the person in the red box and the camera follows them.
- **Press A again:** back to the preview. **Right stick click:** auto-tracking off.

To follow someone else, click them in the main monitor.`
      },
      {
        title: 'Working with auto-tracking',
        body: `- Move the **left stick or triggers** any time to take over. Let go and tracking picks up again.
- While tracking, the **right stick** moves the comfort zone (where in the frame the speaker is kept).
- The **Wide, Medium and Close** buttons in the Auto-tracking panel set the shot size.
- **L** on the keyboard locks or unlocks the speaker.

What you'll see in the main monitor:

- **Comfort zone** (solid box): green while the speaker is inside it, **amber with "re-centering"** while the camera moves to bring them back.
- **Settle zone** (dashed box inside it): where the camera's move stops.
- **Red box** on the person being followed, marked LOCKED once you go live.
- Under the monitor, badges such as **ON AIR** and **LOCKED ON PERSON**, and a help line that reminds you: click someone to lock on them instead, L unlocks, A stops and goes back to the preview.
- In the camera list, the camera's button shows **Tracking** next to LIVE or PVW.

What the labels mean:

- **LOCKED:** following one person, and it won't switch to anyone else.
- **WAITING:** the person left the shot; a dashed box shows where they were last seen.
- **HOLDING:** someone is crossing in front, so LW Broadcaster holds still for a moment.`
      },
      {
        title: 'When things go wrong',
        body: `- **Controller stops responding:** check its battery or cable, then press a button so LW Broadcaster picks it up again. Use the keyboard backup meanwhile.
- **A camera won't move:** tell the director, who cuts to another camera. A lead checks the camera.
- **You moved the wrong camera:** stop, check which camera is selected, and recall its preset.
- **Tracking follows the wrong person:** click the right person in the main monitor, or unlock with L.
- **Shot drifted or looks soft while live:** tell the director before you fix it.
- **Wrong controller is the director (setup 4):** click **Make controller 2 the director** in the Controller 2 bar, or hold **View** and press **LB + RB** on the controller that should direct. It buzzes long to confirm, and each person keeps their camera.
- **Not sure what to do:** ask the director for the wide safe shot, then sort it out.
- **If all else fails:** tell the director, then close LW Broadcaster and open it again. Closing LW Broadcaster does **not** stop the stream or affect the TC1; the stream and the live shot keep going. While it's closed you can't move cameras, so the director should hold on a steady shot until it's back.`
      },
      {
        title: 'Stay calm',
        body: `Every broadcast team has things go wrong. Viewers forgive a slow cut to a wide shot. They notice panic: whip pans, sudden zooms and shots flipping back and forth.

Say what happened, go to the safe shot, fix it off program, and tell your lead afterward.`
      }
    ],
    task: 'At rehearsal, start a tracking preview, go live on the speaker, take over with the stick, then turn tracking off.',
    check: 'Module 8 quiz on the Quizzes tab.'
  }
];
