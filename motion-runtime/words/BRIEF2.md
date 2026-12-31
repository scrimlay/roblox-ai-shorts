# Split of work (owner approved). The sandbox stays on.
You write all code. The reviewer runs everything that starts another program: voice, FFmpeg, Chrome (`run.cjs`, proof.sh, full.sh), finish.ps1. Do not try to start FFmpeg, Chrome or a browser, and do not work around the earlier refusal. `node --check` and plain Python/Node file work are fine; if one of those is refused, skip it and say so.

Done already: 41 voice clips, timeline.py, cuts.json, words.json, speech.json, voice.npy (total is the last value in cuts.json; frames = round(total*30)). Do not regenerate or edit those.

# Your job this round
BRIEF.md still holds for story, look, staging, hard quality rules and extras. Write everything up to the first render:
1. people.js / rig.js: the girl and dad as new ids (state the ids), costumes, scarf, broom.
2. `_words.js` replacing `_nye.js` (delete nothing outside this folder): 3D block-letter builder with correct, readable, unmirrored spelling, materials, drop/bounce/settle motion, instanced avalanche, hill, bridge, shed with nine locks, bakery squash, stage, lantern and dawn lighting, extras. Remove all New Year props, snow, fireworks and clock effects.
3. `_s.js`: all 41 shots, one function per beat, acted as BRIEF.md says. Work out hand, foot and prop positions numerically, so held things touch hands, feet plant and bodies keep clear space. Watch for duplicate top-level names with engine files (all files are joined into one script). Check the parent-folder `../stone/_tail.js` used by mk.sh; copy it here as `_tail.js` and update mk.sh.
4. Update sound45.py (effects per beat, footsteps ids, music levels), captions.py (41 beats, hot words, no caption over 3D words), full.sh, finish.ps1, verify.py, thumb.py. Read counts from cuts.json where simple instead of hard-coding. Also make proof.sh accept beats and produce a sheet `<dir>.jpg` through sh4.py with beat numbers.
5. Build shots.js the way mk.sh does and run node --check on it. Also statically check the joined film file for duplicate declarations and undefined helpers.

Reply under 200 words: ids used, files changed, what was checked, what is unproven, extras used. The reviewer then renders proofs and sends you the sheets as pictures to fix from.
