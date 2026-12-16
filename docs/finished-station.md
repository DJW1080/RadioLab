# RadioLab finished station: design and build specification

This is the target for the **RadioLab Demo Station** shown in the concept illustration. The original illustration is a **mockup**; its song names, artwork, schedule and live badge do not represent real audio or listener activity. The course should converge on this design without copying production L8Nite TX credentials or data.

## Visual language

- Midnight-blue background, subtle cyan/indigo gradients, warm amber studio highlights.
- Header: RadioLab waveform mark, **Build. Experiment. Broadcast.**, Home, Schedule, About, How It Works, Build the Station and **Go to Studio**.
- Hero: square artwork on the left; now-playing label, large title, artist, description, progress, transport controls, volume and an **ON AIR** badge in the middle; atmospheric studio photography/illustration on the right.
- Feature strip: Live Streaming, Growing Community, Open Source and Hands-On Course.
- Lower two-column panels: **Today's Schedule** and **Recently Played** with thumbnail, title, artist and relative time.
- Footer: RadioLab branding and links to the course/repository.
- Mobile: stack artwork, metadata and controls; cards become one column; all controls remain keyboard and touch accessible.

## Progressive build contract

| Part | Visible result | Functional result | How to check |
| --- | --- | --- | --- |
| 1 (01-05) | Header, player hero, artwork, now-playing, controls, visualiser | Local sample or generated audio plays and stops | 320px/mobile and desktop; keyboard; volume; metadata |
| 2 (06-10) | Part 1 plus programme guide, recent history, studio entry | Local Icecast/Liquidsoap stream and a separate local status/studio experiment | Source interruption, rotation, JSON and schedule display |
| 3 (11-15) | Complete responsive landing page, studio access and footer | HTTPS, authenticated control boundary, status checks and documented rollback | Different devices, inaccessible private routes, restart/recovery checks |

## Content model (illustrative)

```json
{
  "station": "RadioLab",
  "tagline": "Build. Experiment. Broadcast.",
  "status": "demo",
  "nowPlaying": {"title": "The Midnight Hour", "artist": "Luna River"},
  "schedule": [
    {"start": "22:00", "title": "The Late Shift"},
    {"start": "00:00", "title": "Night Tracks"},
    {"start": "02:00", "title": "The Morning Mix"},
    {"start": "06:00", "title": "Daybreak"}
  ]
}
```

Do not label the demo **ON AIR** until an actual station status check confirms a live source. Do not display invented listener counts as real metrics. The final course implementation must replace mock data with real data, or clearly mark its demo mode.

## Course alignment instructions

- Projects 01-05 should progressively develop one reusable `index.html` and its CSS/JS rather than five unrelated interfaces. The existing lessons are conceptual exercises; consolidate their results into the target player during implementation.
- Projects 06-10 should add an independent local backend, schedule and history while preserving the player UI. Do not expose administrative controls without authentication.
- Projects 11-15 should package, secure and verify that same application. Capture **actual screenshots** at the end of each part, compare them to the SVG checkpoints, and replace the illustrative previews only when validated.
- Include a narrow mobile screenshot for the final stage as well as desktop.

## Visual reference status

The SVG files in `docs/previews/` are staged design guides, **not evidence that the features have been implemented**. They deliberately omit photorealistic studio artwork from the original concept image. The course's eventual running demo should provide a licensed or original studio hero image and real screenshots.
