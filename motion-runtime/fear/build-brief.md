# Build In My Town 012 "Nothing Behind Dad"
You build the picture and sound. The story (story.mjs), voices (voice/, voice.npy) and timing (cuts.json, words.json, speech.json: 55 beats, 4428 frames, 147.6 s) are finished: do not change them. Work only in this folder (motion-runtime/fear). It is a copy of 011's code (../liar, read-only). Read "../../How to make an In My Town video.md" first; its Look, Shots, Sound, 010 and 011 sections apply. Reuse the existing helpers (A, gr, pop, sqz, boom, F, C, HL, BL, ray, mist, burst, reach...) and cut what this film does not use.

## Story in one line
Everyone is followed by a monster of what they fear. Dad seems to have none. His fear is an EMPTY copy of his daughter's yellow coat; it is only visible when she is not in it.

## Look goal
Over the top, "that must have taken ages". The monsters are the stars: big, detailed, always moving (breathing, blinking, dragging, wobbling, follow-through a beat late). Autumn harbour town: orange leaves, wet cobbles, boats, sea wall, old lighthouse, thick night fog. It must not look like snowy 011. New wardrobe and silhouettes, but keep the same rig, faces and render quality.

## Cast
- Wren (new id, lead): bright YELLOW hooded raincoat with big white toggles, black bob, red wellies, freckles, small lantern. Coat always on, zipped, hood up or down.
- Dad (new id): big, navy jumper, orange wool hat, big ginger moustache, no beard. Always looks calm; tiny glance back at Wren.
- School boy (new id), plus existing townsfolk, each with a fear in the background.
- Fears, new file monsters.js, each a function with pose options:
  - Mayor: a 20 ft chicken, mad eyes, huge feet, bobbing head.
  - Postman: huge shaggy dog, mostly teeth, very long tongue.
  - Teacher: giant spider in eight red high heels, eyelashes, handbag.
  - Boy: something silly and small enough to embarrass him (a giant broccoli with arms). Joke is only seen, never spoken.
  - Three or four quick background ones of your choice (e.g. a dentist's chair with teeth, a balloon clown fish, a walking alarm clock).
  - Gus, the dark: 9 ft shaggy ink-black beast, ELEVEN eyes of different sizes that blink separately, long arms, small horns, smoky edges. Scary at first, lovable by the end. Must read against night: rim light and eyes.
  - The empty coat: Wren's exact coat with a dark hollow hood, sleeves hanging, no face, no hands, no legs; scalable from her size to 100 ft. Cloth-like sway. Eerie, then tender. NEVER put eyes or a face in the hood.

## Beats (number: picture)
0 street, Wren walks to camera, a parade of monsters behind people, hook clear in first second. 1 chicken over Mayor. 2 dog. 3 spider heels clacking, tilt up. 4 man hides behind a lamp post, his fear leans round it. 5 wide street of everybody and fears. 6 Wren alone, lights go out behind her, Gus's eyes open one by one. 7 Gus full reveal, breath blows her hair. 8 school kids laugh, their own fears laugh too. 9 Dad, clean heroic low angle, empty space behind. 10 storm sea, Dad hauls someone into a boat. 11 Dad walks home, camera slides round to show nothing behind him. 12 same move ends on Wren jogging right behind him in her coat, exactly where a fear would be: PLANT the twist, frame it like the other fears. 13 townspeople cheer Dad. 14 boy points, broccoli behind him. 15-16 kitchen or boat shed, lamp light, Wren and Dad. 17 close on his hands checking the zip twice, his worried eyes. 18 Dad tight. 19 Wren hurt, he glances back. 20 she sets off with a lantern, determined. 21 lighthouse at the end of the wall. 22 tiny Wren on the wall, huge Gus behind. 23 fog swallows the wall. 24 waves over the wall. 25 lantern dies. 26 nearly black, face and hands. 27 one eye opens behind her. 28 chase, two shots' worth of energy. 29 top-down, wall ends, she falls. 30 giant hand catches her coat, freeze, big impact. 31 Gus gently sets her down. 32 eleven eyes light like lamps, fog glows, awe. 33 screaming townsfolk run. 34 huge shape in fog. 35 it towers past the lighthouse. 36 sleeve, then hood, seen in parts. 37 Wren looks at her own coat then up: realises. 38 full giant coat, tiny people for scale: the money shot. 39 slow push into the empty hood, silence. 40 tiny Dad below with a lamp, shouting. 41-42 Dad tight, crying, scared. 43 quick flash of earlier shots: street, kitchen, walking home, coat outline ghosted around Wren. 44 the beat-11/12 framing again, she steps out of place and the empty coat is left standing behind Dad. Clearest shot of the film. 45 she rides up on Gus and puts her hand in the giant sleeve. 46-47 it shrinks in springy jumps until it settles on her. 48 Dad kneels, hug, "stay close". 49-50 faces, small smile. 51 day, Gus carries her tiny school bag, wearing it proudly, townsfolk wave. 52 night, house window, the big coat peeks out like a worried parent, funny. 53 echo of beat 0, everyone friendly with their fears. 54 Wren and Dad walk away hand in hand, the coat's empty sleeve holding his other hand; hold 3 s.

## Rules that caught us before
- Exactly 55 functions in S. Continuity: a fear never vanishes from its owner without reason; Gus is with Wren in every shot she is in outdoors (at least his eyes or shadow); Dad has nothing EXCEPT when Wren is away from him.
- Something moves in every shot. Shot size changes nearly every beat. Both faces visible in two-person shots; limbs never cross faces. Night faces must be readable. Keep the area around y=1390 of 1920 clear for captions.
- Frames must be a pure function of time (rendered in parallel ranges).
- No duplicated camera set-ups in neighbouring beats, except the deliberate 12/44 match.

## Also adapt
- sound.py: this story's effects on the beats (monster voices, heels, breath, waves, catch impact, fabric creak, shrink pops), music dips to near silence at 26-27 and 39, swells at 44-47. Same loudness targets.
- captions.py (55 beats, hot words, Dad and boy colours), verify.py (names Wren, Gus), finish.ps1 (last frame 4427, count 4428).
- Timeline-dependent numbers copied from 011.

## Checks
Run `W=360 bash proof.sh '[.15,.6,.9]'` or a few beats at a time. Do NOT open every sheet separately: tile into large sheets and look at them yourself, fix, repeat until every beat reads. Then write proof/ALL.jpg: one frame per beat at 60% (11 columns x 5 rows, 160 px wide each, beat number in the corner). Make master.wav, story.ass, story.srt. Do NOT run the full-size render; Claude does that after review.
Keep a short progress list in BUILD-NOTES.md so work can resume. Final reply: beats you are least happy with, by number, and anything not done.
