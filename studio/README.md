# VinoPrep studio
Makes the short videos (Reels) for @vinoprep_app: 1080x1920, 30 fps, no filming, original music.

Setup: `cd studio && npm i` (fonts). Needs Python with playwright (Chromium), numpy, Pillow, and ffmpeg.

- `python3 film.py test <video> 0.5 4 9` draws a few frames and `out/<video>_sheet.jpg`: always look at them first.
- `python3 film.py make <video>` renders `out/<video>.mp4` with music.

A video is one file in `videos/`. It draws SVG strings with the helpers in `lib.js` (`txt`, `wrap`, `up`, `sc`, `pill`, `bottle`, `glass`, `flute`, `grapes`, `pin`, `page`, `endcard`) and ends with `const VIDEO={end,cuts,scenes,pops}`. Times are in seconds; `scenes[i]` runs from `cuts[i-1]` to `cuts[i]`. `map.js` holds the France map (`MAP`) and the Bordeaux details (`BX`); `pouilly.js` and `bordeaux.js` show how to zoom. Copy the closest existing video to start a new one.

Layout: keep text between y=220 and y=1530 and x=70 to 1010 (Instagram covers the rest). The question is on screen from the first frame.

Still images: `python3 film.py still <name>` renders every slide of `SLIDES` in `stills/<name>.js` at 1080x1350. `tapwater.js` is a single student life image, `frenchnames.js` a carousel with maps (`PT` in `map.js` holds places on the France map).

`map_es.js` holds Spain (`ES`: country, river Ebro, simplified Rioja zones); `stills/rioja.js` shows how to use it, `map_es.cjs` rebuilds it. `videos/pinot.js` uses the France map moved east to show Alsace and Italy.
