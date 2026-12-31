# 012 rework: make every shot ACTED. Work only in this folder (fear2)
The owner likes the idea and the look. They dislike how the story plays: "the people running are barely moving. I want intricate, fully animated movement, so the characters feel like people in a movie."
Do not touch ../fear, D:/Shorts or any other folder. No uploads, no installs, no downloads. Keep all character designs, sets, monsters, textures and colours.

## What is new (read first)
- `rig.js` replaces the old actor/A/reach. FILES order: `start people rig base town gsets parts wsets monsters shots`. Make that the default in run.cjs and proof.cjs.
- Bodies now bend at waist, chest, elbows, wrists, knees, ankles. Clothes bend too.
- `going(id,kind,dist,phase)` = locomotion pose; kinds run, sprint, jog, walk, strut, sneak, tired. `dist` MUST equal the actual distance the actor moves on the ground, or feet slide. For tracking shots move the actor through the set and move the camera with it.
- `play(keys,x)` = keyed acting with springs, overshoot and lag. `over(pose,layer)`, `flail(t,id)`, `headGrab(t,id)`, `addP`, `flip`, `mix`. Pass with `A(id,x,z,yaw,emotion,{pose})`, `wren(...)` likewise.
- `reach(p,k,worldPoint,pole)` puts a hand on something. `plant` places feet. See `mtest.js` for working examples (sprint, crowd, acting) and `t2.jpg` for how they look.
- The old A options (step, stride, arm, side, lean...) still work but are only a fallback: do not use them for any main character.
- `story.mjs` (45 beats), cuts.json, words.json, speech.json, voice.npy are new and final. `shots-v1.js` holds the 55 old shots: reuse sets, camera helpers and monsters from it.

## Rules for every shot
1. One clear physical action with cause and effect, readable with the sound off. No standing and talking. No sliding, no sin-wave arm waving.
2. Anticipation, action, overshoot, settle. At least 3 keyed poses per second-plus shot for the main character. Something always moves, including eyes, head and hands. A held pose lasts at most 0.4 s.
3. Main character fills 45-80% of frame height, or is a tiny figure against something huge on purpose. Full body visible whenever legs are the action.
4. Cut every 1-2 s: use cutN/vN inside longer beats, changing size AND angle. Match action across cuts and keep screen direction.
5. Hands touch props and people properly. Everybody in the background does something different.
6. Monsters act too: body squash, limb gallop, heads turning, blinking. Contact makes dust, splash, camera kick.
7. Frames stay a pure function of time t. No state between frames, no Math.random.

## Shots (beat: action)
0 Mayor sprints at camera from the giant chicken, loses hat, grabs for it; cut side view, whole street running with monsters behind; cut Wren walking calmly through them with Gus tiptoeing behind.
1 Mayor skids round lamp post, chicken pecks, he hurdles a crate.
2 Teacher sprints in, looks back; cut to spider's legs trotting in red heels, one ankle wobbles.
3 Postman sprinting flat out, letters flying, dog's jaws snap at his bag; he high-steps faster.
4 Wren in bed or doorway at night, pulls hood tight as the eyes open one by one behind her.
5 Gus rises to full height as she cranes back; breath blows her hood forward, she flinches, peeks.
6 Dad strides (strut) down street; people and monsters jump out of his way.
7 Dad at sea: hauls rope hand over hand, wave hits, he braces, heaves the fisherman aboard.
8 Dad walks home, glances back: empty street. Wren jogs to keep up, two steps to his one.
9 Schoolboy leans in, pokes her coat, laughs bending double.
10 Kitchen: Wren climbs onto chair, leans over table to him.
11 Dad freezes mid-sip, lowers mug, kneels, zips coat, tugs it, tugs again (reach on the zip).
12 Dad close-up, hands on her shoulders, eyes flick past her.
13 Wren turns away, shoulders drop, kicks at floor, he half reaches and stops.
14 She swings leg over window sill, drops, lands in crouch, runs; Gus squeezes through after.
15 Runs onto sea wall and points lantern up at lighthouse; wide reveal.
16 Sneaks; fog rolls over boots; she waves it off, turns round on the spot.
17 Wave smashes wall; she ducks, is knocked sideways, scrambles up soaked.
18 Lantern dies; she shakes it, hits it, hugs it.
19 Dark; breath moves her hair; one eye opens; she turns head very slowly.
20 Explodes into sprint, lantern dropped, low tracking camera.
21 Gus gallops on all fours, gaining; quick cuts feet / eyes / over shoulder.
22 She takes off and leaps gap (slow motion at the top), lands rolling, slides on her knees under chains; Gus bursts through.
23 Skids at edge, arms windmill, tips over; fall from above.
24 Huge furry hand snaps shut on her coat; she jerks to a stop and swings over sea.
25 Gus lifts her gently, sets her down, straightens her hood; she blinks. Flash of him earlier shielding her from the wave.
26 Eyes light one after another, beams sweep the sea; she steps forward in awe.
27 Town stampede toward camera: 12+ people, all running differently, stumbles, one carries another, monsters running away too.
28 Wren and Gus turn together; shape moves in fog; Gus hides behind her.
29 Sleeve swings through fog over lighthouse; hood turns.
30 Her face: she looks down at own coat, touches zip, looks up.
31 Coat takes a step, harbour shakes, boats jump; empty hood looks in at us.
32 Dad sprinting along wall under it, slips, gets up, cups hands and shouts.
33 Dad stops, bent over, gasping, hands on knees; sees her.
34 Tight: his face crumples, hand to mouth.
35 Fast flashbacks: zipping coat, holding hand at road, lifting her over puddle, big coat shadow behind them each time.
36 Wren sprints straight AT giant coat, past Dad's grab, Gus galloping beside her.
37 Gus throws/boosts her; she climbs buttons hand over hand; reaches into the sleeve cuff.
38 Coat folds down in three jolts with her inside until it fits; she lands; Dad arrives sliding on his knees.
39 Hug that knocks both back; he lifts her off the ground.
40 She pulls back, wipes his face with her sleeve.
41 He laughs and cries, pulls hood down over her eyes.
42 Morning: Gus skips along wearing the school bag, trips, she drags him by paw.
43 Night window: big coat paces, checks clock, presses to the glass; Wren waves running home.
44 Dad and Wren walk away along pier hand in hand, she jumps, he swings her; coat-shadow the size of her walks behind them. End mirrors beat 0 for a loop.

## Order of work and checks (use parallel processes: at most 3 renders at once)
1. Write `shots.js`. Update any count checks (55 beats) to 45 and frames to the new total from cuts.json.
2. `clip.sh NAME START END EVERY` makes a movie and a motion strip. LOOK at strips (EVERY=5) for all 45 beats at W=360. Fix: static bodies, feet off floor or through it, limbs through bodies, props not in hands, subject out of frame, blocked camera, dark unreadable frames.
3. Update sound.py to the new cues (footfalls on real foot contacts, whooshes, impacts, wind, monsters), captions.py, cover text unaffected. Mix -14 LUFS +/-1, true peak under -1 dBTP. Rebuild audio with python.
4. Run proof (same pose regardless of render order). No page errors.
5. Make `preview.mp4`: all beats, W=540, with master.wav and captions. DO NOT do the 1080 final render: Claude reviews the preview first.
Write MOVE-NOTES.md: what each check gave, honest list of weak shots. Reply in under 200 words.
