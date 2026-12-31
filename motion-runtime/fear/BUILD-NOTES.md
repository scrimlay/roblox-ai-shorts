# 012 Nothing Behind Dad | Claude review
- [x] 55 shots. Renderer loads monsters.js between wsets and shots. The original smoke list works too.
- [x] W360 headless proofs at 15/60/90%. Checked the tiled frames. Adjusted hollow hood, schoolyard, rescue, spray sorting, catch and sleeve reach.
- [x] 48 kHz stereo master, 147.600 s, -13.5 LUFS, -2.6 dBTP. Offline word agreement 97.81%. Speech differences in mix-score.log. Music comes from the existing channel library. Rights unchecked.
- [x] 413 ASS words and 55 SRT cues. At 63.746 s two words share an onset. ASS gives THE an 80 ms lead. Source timing untouched.
- [x] All 165 camera/pose checks matched in reverse order. 90 JPEG files differed slightly, worst whole-image mean absolute difference 0.0383/255. See review-checks.json. All 60 locked hashes match.
- [x] Listened to selected mix passages including 18, 24, 29 and 45. The words flagged by Whisper in those lines are audible. A full listen and encoded MP4 test remain.
- Review 17 for the subtle double zip, 24 for the spray across Gus and 45-47 for sleeve contact and shrink continuity. See proof/finish-check.jpg. Smoke 30 passed.

## Delivery after review
- [x] Revised 0, 5-7, 17, 24, 34-35, 38, 40-41, 44-47 and 54. Rechecked all 55 at W360 and inspected Gus across the film. Additional eye and zip samples in proof/zip-lids.jpg.
- [x] W1080 GPU ranges 0-1475, 1476-2951, 2952-4427. Kept all 4428 frames in finalframes. All 60 locked files still match.
- [x] Ran finish.ps1 and decoded final.mp4 end to end. H.264 BT.709 1080x1920 30 fps, AAC stereo 48 kHz, both 147.600 s. No dropped or duplicate frames. Encoded mix -13.5 LUFS, -1.7 dBTP. Word match 97.81%, same six differences as the master in score.log.
- [x] Inspected review-final.jpg and review-motion.jpg extracted from final.mp4 by review-final.py. Checked thumb.jpg from cover.js and thumb.py. Headless checks and sampled visual review only. No publication.
- SHA-256 14b2d050a2b8998d7695c4f4a8f3587c24477ee087d06d6d5ef6dbf68cfafe91
