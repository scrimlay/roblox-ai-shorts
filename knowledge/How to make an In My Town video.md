# How to make an In My Town video (exact 007/008 method)

Read this fully before starting. Working examples: `motion-runtime/lost` (007) and `motion-runtime/glow` (008). Copy, never edit, those two folders.

## What it is
A vertical Short, 1080x1920, 30 fps, about 2:10 to 2:25. Real 3D scenes in three.js, rendered frame by frame in headless Chrome, with Kokoro voices, synthesised sound effects, the channel music and one-word captions. No video generator is used. One spoken line = one shot = one function.

## Order of work
1. **Story** (`story.mjs`). About 50 to 60 short spoken lines, 400 to 430 words.
   - Line 1 is always "In my town, ..." plus one strange rule, clear within 3 seconds.
   - Rule, who the kid is, what hurts, small win, loss, crisis, twist at about 70%, big feeling, happy or bittersweet end, last line echoing the first.
   - Plant the twist early where people can see it. 008: Rio's light is the same cyan as Juno's empty heart, and Mum's light flickers because "it flickers when you lie".
   - The twist must change what earlier scenes meant. The bully or villain gets a reason. One small joke in the sad half.
   - Short, plain, speakable sentences. The hero solves it by a choice.
2. **Voice** (`voice.mjs`). Kokoro q8, local. Narrator af_heart 1.03. Others: bm_george .9 (old man), bf_emma .9 (mum), am_puck .98 raised 1.13x (boy). Do not change the narrator.
3. **Timing** (`timeline.py`). Trims each line, adds hand-set pauses (`pause`), aligns words with Whisper, writes cuts.json, words.json, speech.json (lip sync), voice.npy. Give big moments .7 to 1.1 s of silence and the last shot 3 s or more.
4. **Characters** (`people.js`). `actor(id)` builds a block rig; `cloth`, `groom` and `face` draw outfit, hair and expression.
   - NEW lead and new side characters every video. Add new ids at the end of every palette array, `sizes`, `cloth`, `groom` and the cast length.
   - Existing people come back only as background townsfolk: 1 Moss, 3 baker, 4 sailor boy, 5 wizard, 6 lumberjack, 7 postman, 8 pink bun girl, 9 mohawk, 10 Juno, 11 Rio, 12 Mum, 13 Bea, 14 nurse. Hide one small callback for the comments (008: Moss in the yellow hat).
   - Each lead needs a silhouette you can recognise in black: hair, one prop, one colour.
5. **Sets** (`town.js`, `sets.js`). `base.js` and `town.js` give the street. Add 3 to 5 new sets in a new sets file, plus a `looks` entry (sky, fog, lights) for each mood. Change weather or season so each video looks new. Every set must be switched off in `setup()`.
6. **Shots** (`shots.js`). `S` is an array with exactly one function per spoken line. In each: open set and light, place people with `A(id,x,z,yaw,emotion,{...})`, props, then camera `C(...)`.
   - Useful globals: `u` = 0 to 1 through the shot, `dt` = seconds into it, `E(a,b)` = eased ramp, `pulse(a,b,c)`.
   - `A` options: arm, out, pitch, turn, tilt, lean, step + stride for walking, sit, talk, tear, gaze, y + air for jumps. `reach(actor,hand,point)` puts a hand on something.
   - The picture is only 0.56 as wide as it is tall. Two people need picture height 8.5 to 10; a face needs 3.6 to 5.
   - Something must move in every shot: camera push plus one body action. Never leave people standing still (the owner's biggest complaint).
   - Change shot size nearly every line. Keep both faces visible and arms off faces.
   - Keep captions clear: nothing important around y = 1390 of 1920.
7. **Sound** (`sound.py`). Sound effects are written against beats with `B(beat, fraction)`. Music level `K` follows the feelings and drops to almost nothing before the twist, then swells. Voice stays on top. Final loudness about -13.5 LUFS, peak under -1.5 dB.
8. **Captions** (`captions.py`). One word at a time, Arial Black, white, key words yellow, other speakers in their own colour. Update the `hot` word list and the number of beats.
9. **Proof before rendering.** Render stills at 15%, 60% and 90% of EVERY beat at about 300 px wide, tile them, and look at them. Fix, repeat. Check for: washed-out faces, cropped heads, arms over faces, people inside walls, black or empty frames, hands that do not meet. In 008 this caught a camera inside a house and glow turning faces white (use pale light and low intensity near faces). Only then do the full render.
10. **Render and encode**, then decode the whole file, transcribe the final mix (at least 97% match to the script), and look at a contact sheet of the finished video.
11. **Thumbnail.** Use imagegen in the "We're Inside" / "Born With No Light" style: huge crying or shocked face up close, hand to camera, second character behind, neon rim light, slanted white + yellow text with thick black outline, 2 to 4 words. Do not give away the twist. JPG, 1080x1920, under 2 MB.
12. **Files** in `D:\Shorts\NNN - Name\`: mp4, srt, thumbnail, and a txt with title, description, tags, pinned comment. Title pattern: "In My Town, (rule)... (but me)" plus one emoji.
13. Update `Production Handoff.md`. Say honestly what was and was not checked.

## Running it on this PC
- The `glow` copies of run.cjs, voice.mjs, render.sh, fin.sh, sound.py, captions.py, cover.py and timeline.py contain Linux paths from Claude's workspace. On Windows start from `lost/run.cjs`, `lost/voice.mjs`, `lost/proof.sh`, `lost/proof.cjs`, `lost/encode.sh` and `lost/check.cjs`, which render on the graphics card.
- Set `FILES=start people base town sets shots` so the sets file is loaded. `proof.cjs` reuses run.cjs.
- In `glow/*.js` replace the fonts: Archivo Black to Arial Black, Gelasio to Georgia, Patrick Hand to Segoe Print.
- Replace the fixed numbers 61 (beats) and 4259 (frames) in the `lost` scripts with your own counts.
- Music: `D:/Shorts/_Assets/Music/In this town roblox background music.mp3`. Rights are unchecked, so say so.

## Look the owner likes
From Shorts he watched on 2026-12-31: very tight face close-ups, big shocked eyes with a sweat drop, shots framed through doors and windows, top-down shots, dark lamp-lit rooms, strong shadows, bold single-word captions. Learn the technique only. Never copy another channel's characters, story or shots.

## Rules
- Never upload, publish or comment unless the owner says so for that video.
- Do not edit or delete older videos or their folders.
- No paid tools. Keep updates short.

## New in 010 (motion-runtime/giant): how to go bigger
Load order: `start people base town gsets shots`. Reuse these before inventing new ones.
- **Scale**: `A(...,{k:3})` grows a character. `mini` is the whole street shrunk to toy size, so a normal rig next to it looks 100 feet tall. `bigDad()` is the same rig at 6.6x behind a normal-size child. Always put something small in frame to prove the size.
- **Snap, not slide**: `pop(time)` is a springy 0 to 1 with overshoot, `sqz(time)` is squash and stretch that rings out. Growth happens in jumps, with a short squash just before.
- **Impact recipe**, all on the same moment: `pop` + `sqz` + `quake=boom(t)` (camera shake) + `linesOn` (speed lines) + `fx.radial` (zoom blur) + `burst()` (debris) + `wave()` (shock ring) + `BOOM` and `GROW` sounds. Use it on about 8 beats, never all of them, so it still hits.
- **Faces**: `rage` (roaring, white eyes) and `wide` (big shocked eyes, sweat drop). `red:0..1` flushes the skin, `steam(id)` blows steam from the ears.
- **Water and cracks**: `jets(leak(n))`, `crack(0..1)`, `swell()` for the sea.
- **Reveals**: start tiny and close (a shop door), then rise and pull back to the giant.
- Check that beards, arms and roofs do not hide a mouth or face at the key moment. That was the main fix in 010.

## New in 011 (motion-runtime/liar): crazy characters
Load order: `start people base town gsets parts wsets shots`. Start new videos from `liar`: its sound.py, captions.py and finish.ps1 have Windows paths.
- **Body parts**: `gr(id,kind,slot,on,[pos],[rot],size,opts)` after `A()`. Kinds include tent, trunk, fox, horn, bunny, eye, claw, ears, arm, fly, dragon, antler, beak, peacock, head. All of them wobble by themselves. `mum(...,n)` wears n parts, `lies(n)` stacks them on Olive, `forty(q)` is the 41-part Mayor, `mega()` is bird legs.
- **Pop recipe**: size = `pop(time)`, plus `sqz`, a small `quake`, and the `POP(t,gain,pitch)` sound. Raise the pitch on each one in a run.
- **Escalate**: one part in the hook, nine by 12 s, 41 at the climax.
- **Main fixes**: wings, tentacles and arms hide faces, so fold or hide them in reveals and hugs (`fold`, size 0). If the rule says something is permanent, check that every later shot still shows it.

## New in 012 (motion-runtime/fear): low-usage workflow
Start new videos from `fear`. Load order adds `monsters` between wsets and shots.
1. New chat. Claude writes story.mjs and voices.json, runs `node voice-any.mjs FOLDER`, then timeline.py.
2. Claude copies build-brief.md, changes story, cast and beats, and sends it with the codex-partner skill. Codex builds everything and makes one 55-beat sheet.
3. Claude opens that one sheet and sends ONE batch of fixes, including the full render. Then one final sheet plus one motion sheet.
4. Check the hook, twist, biggest shot, last shot and thumbnail hardest. These needed fixes in 012.
- An invisible twist needs a before and after in the same framing (12 and 44).
- The thumbnail must show the person its words name, and must not show the twist.
- A coloured prop needs a background of another colour, or it disappears.
