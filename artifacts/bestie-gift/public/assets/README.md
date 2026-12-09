# Replaceable gift media

- The `kitten-grumpy.png`, `kitten-shy.png`, and `kitten-smiling.png` files are transparent conversions of the uploaded kitten poses. Replace them with other transparent PNGs, or update their paths in the `CONFIG` object in `src/script.js`.
- Replace `photobooth-1.svg` through `photobooth-3.svg` with your photo strips, or update the matching paths in `CONFIG`.
- `ramy-sabry-kelma.m4a` is the uploaded song audio, copied without re-encoding. The shared player reads it from `CONFIG.media.song`, starts at `CONFIG.song.startAt` seconds on first play, and keeps its position across screens.
- `gift-forgiveness.mp4`, `gift-massage.mp4`, and `gift-beauty.mp4` are the three gift-box video surprises. Their captions and video mappings live with the gift entries in `src/script.js`.

Keep the filenames and paths in sync with `CONFIG` so the site can find each asset.
