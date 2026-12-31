# Round 1 brief (31 Dec 2026). Owner has said go. Read after BRIEF.md and BRIEF2.md; this wins where they differ.
You are Codex, the builder. Claude is lead and reviewer: runs Chrome/FFmpeg, looks at the pictures, sends one batch of fixes per round. You are the only writer in this folder until you reply.

## What was weak in 014, seen on its final sheets. Do better here.
1. Too many shots are the same front-on medium shot of someone standing. Here no two neighbouring beats may share framing: change size (wide / full body / tight face), angle (low, high, over-shoulder, side-on, top-down, through a door or window) or direction. Put a one-line table of framing, action and light per beat in SHOTS.md first, then code it.
2. Many beats were one held pose. Every beat must read as different poses at its start, middle and end when seen as three small pictures: anticipation, action, reaction.
3. Forearms are big blocks and filled the frame in close-ups, hiding chins, chests and props. In tight shots keep elbows down and out, hands below the chin and wide of the face.
4. Dark figures on dark backgrounds vanished. Rim light or a lighter backdrop behind dad and girl at night. The faces are always the brightest or clearest thing.
5. Beat 0 is the hook. Something must already be falling at frame 0: a readable word bigger than her head lands by 0.6 s and she jumps clear. Beat 1-2 pay off at once.
6. Biggest moments in order: 28 reveal, 17-21 avalanche, 38-40 tiny word. Save the strongest light, scale and camera for these. 27-28 must go still and quiet after the noise.
7. The words must look delicious: rounded bevels, fat proportions, strong colour, contact shadow, squash on landing.

## Work in stages so nothing is lost. Do not spend the run reading: skim _s.js/_head.js/rig.js for the helpers you need, then write.
A. SHOTS.md. B. characters + _words.js. C. _s.js beats 0-12, then 13-26, then 27-40, building with mk.sh and `node --check` after each. D. sound45.py, captions.py, full.sh, finish.ps1, verify.py, thumb.py, jumps.py, proof.sh. E. PROGRESS.md: done, not done.
Also do an actual duplicate-name and undefined-name check on the joined film (order in run.cjs), since node --check on shots.js alone misses it.
Do not start Chrome, a browser or FFmpeg. No subagents. Write only in this folder. No uploads, installs or downloads. If something is refused, report it and do not work around it.
Reply under 200 words: ids, files changed, what you checked, what is unproven, extras used.
