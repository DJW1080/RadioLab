# Build-along map: reproduce the RadioLab demo

The [runnable visual demo](../demo/index.html) is the reference implementation for **appearance**, not a production radio station. It uses mock track and schedule information and a quiet local test tone. Open it in a browser or serve the repository locally with `python3 -m http.server 8080 --bind 127.0.0.1` and visit `/demo/`.

The three [stage previews](../README.md#stage-previews) are illustrative SVG design targets, **not actual screenshots**. Capture real screenshots from the finished stage builds after running and testing them.

## Part 1: Projects 01–05

Keep one HTML/CSS/JS project. Match the demo's header, cover art, now-playing panel, transport button, volume slider and responsive layout. Use a local tone or a recording you can legally distribute. Add an analyser-based visualiser in the learner version.

**Checkpoint:** Sound starts only after Play, stops completely, volume changes, metadata is readable, and the layout fits 320px. Compare to `docs/previews/part-1.svg`.

## Part 2: Projects 06–10

Retain the Part 1 interface. Replace local-only audio with an isolated test Icecast/Liquidsoap stream. Add a local status API, a separate control-room experiment, the programme guide and recently played data. Clearly distinguish test data from live data.

**Checkpoint:** The schedule and history panels appear; the source can disconnect without a false ON AIR label. Compare to `docs/previews/part-2.svg`.

## Part 3: Projects 11–15

Keep the same design and add Nginx, HTTPS, authenticated studio controls, device testing, health checks, backups and a release process. Use a licensed/original studio hero visual to match the concept's atmosphere. Do not reuse L8Nite TX production credentials.

**Checkpoint:** Public player, private studio, mobile layout, and tested rollback. Compare to `docs/previews/part-3.svg` and capture desktop and mobile screenshots.

## Visual acceptance checklist

- Midnight blue with cyan controls and warm studio highlights.
- RadioLab identity and the tagline **Build. Experiment. Broadcast.**
- Square artwork, title, artist, progress, transport and volume controls.
- Studio atmosphere at desktop widths and a clean stacked layout on phones.
- Four feature summaries, schedule and recently played panels.
- No false live status, fabricated listener metrics or unlabelled demo tracks.

**Note:** The illustration cannot be reproduced pixel-for-pixel without the original artwork assets. The HTML demo provides a consistent, reproducible approximation and a concrete target for the course.
