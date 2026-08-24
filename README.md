# Depthscope ◐◑

**Your home 3D cinema.** Depthscope turns standard 3D movie files into something you
can watch with 3D glasses. All processing happens on your GPU via WebGL — nothing is
uploaded anywhere.

![Depthscope showing its animated 3D test pattern in red/cyan anaglyph mode](docs/screenshot.png)

## Quick start

Run **`dist\Depthscope.exe`** — the standalone desktop app. No browser or server needed.
(Copy it anywhere you like — it's fully portable. F11 or F toggles fullscreen, Esc exits.)

Alternative (browser version, same features): double-click **`Start Depthscope (browser).cmd`**,
or run `node server.js` and open http://localhost:8123.

To rebuild the .exe after changing `index.html`: `npm run dist`

Drop in a 3D movie file, pick your glasses type, put on your glasses, and hit fullscreen.

Press **Test pattern** first to verify your glasses and settings — the blue ball
should float out of the screen toward you. If depth looks inside-out, toggle **Swap eyes**.
`test-clip-HSBS.mp4` in this folder is a real 20-second 3D video file (with audio) you can
drop in to test the full playback path; `test-subs.srt` tests subtitles.
(The clip isn't committed to git — regenerate it with ffmpeg:
`ffmpeg -f lavfi -i "testsrc2=size=1960x1080:rate=30:duration=20" -f lavfi -i "sine=frequency=440:duration=20" -filter_complex "[0:v]split[a][b];[a]crop=1920:1080:10:0,scale=960:1080[l];[b]crop=1920:1080:30:0,scale=960:1080[r];[l][r]hstack[v]" -map "[v]" -map 1:a -c:v libx264 -crf 20 -pix_fmt yuv420p -c:a aac test-clip-HSBS.mp4`)

## Features

- **Subtitles**: click **Subtitles…** and pick a matching `.srt` or `.vtt` file
  (subtitle files for any movie are on opensubtitles.org). Subtitles are rendered
  in 3D, floating slightly in front of the picture. Press **C** to toggle.
- **Resume**: reopen a movie and it continues where you left off (press Home to restart).
- Your glasses type, volume, and depth settings are remembered between sessions.

## What files work

3D movies are usually distributed with both eye views packed into one normal video:

| Layout | Common tags in filename | Looks like |
|---|---|---|
| Side-by-side (half) | `HSBS`, `H-SBS`, `SBS` | two squeezed images left/right |
| Side-by-side (full) | `FSBS`, 3840×1080 | two full images left/right |
| Over/under (half) | `HOU`, `H-OU`, `TAB` | two squeezed images top/bottom |
| Over/under (full) | `FOU`, 1920×2160 | two full images top/bottom |

The player auto-detects the layout from the filename and resolution; you can override
it with the **Video layout** dropdown.

Container/codec support is whatever your browser can play: MP4 (H.264/HEVC), WebM, and
most MKVs. 3D Blu-ray discs/ISOs (MVC format) are **not** playable directly — convert
them to SBS first (MakeMKV + ffmpeg, or any "3D Blu-ray to SBS" tool).

## Glasses / display modes

- **Red/Cyan (Dubois)** — best quality for the classic red/cyan glasses. Half-color and
  grayscale variants are available if you see too much ghosting.
- **Green/Magenta**, **Amber/Blue** — for TriOviz / ColorCode-style glasses.
- **Interlaced rows/columns** — for passive polarized 3D monitors/TVs (use fullscreen so
  rows align with physical pixels; toggle Swap eyes if depth is inverted).
- **Checkerboard** — for DLP 3D TVs.
- **Side-by-side / Top-bottom out** — send to a 3D TV and select the matching 3D mode on
  the TV; the TV's shutter or polarized glasses do the rest.
- **2D left/right** — watch a 3D file flat.

**Depth adjust** shifts convergence — drag it if the picture is uncomfortable to fuse or
you want more/less pop-out.

## Fixing files that won't play (no audio / codec error)

Many 3D MKV files carry DTS or TrueHD audio, which browsers can't decode. ffmpeg is
already installed on this PC (via winget). Fix a file without re-encoding the video
(fast, lossless picture):

```
ffmpeg -i "movie-3D-HSBS.mkv" -map 0:v:0 -map 0:a:0 -c:v copy -c:a aac -b:a 256k "movie-3D-HSBS.mp4"
```

(If `ffmpeg` isn't recognized in an old terminal window, open a new one so PATH refreshes.)

If the video codec itself is unsupported (rare), re-encode:

```
ffmpeg -i "input.mkv" -c:v libx264 -crf 18 -c:a aac -b:a 256k "output.mp4"
```

## Keyboard shortcuts

Space play/pause · ←/→ seek 10s · ↑/↓ volume · F fullscreen · S swap eyes ·
C subtitles on/off · Home restart movie · [ / ] depth adjust · M mute ·
double-click fullscreen
