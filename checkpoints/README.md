# Completed code checks at the end of each part

These are **reference implementations** to compare with your own work. They are deliberately isolated from the production L8Nite TX station.

## Part 1 (after Lesson 05)

Open [the complete player](part-1/index.html) in a browser. It includes a responsive player, artwork illustration, now-playing example, play/stop, volume, mute and waveform. No server required. Turn your device volume down first.

**Pass:** A soft tone starts and stops, volume/mute work, waveform moves, and the layout fits 320px.

## Part 2 (after Lesson 10)

From the repository root run:

```sh
node checkpoints/part-2/server.mjs
```

Open `http://<scrubbed-url-domain>/%60. The [complete local example](part-2/index.html) reads `/api/station` from the [server](part-2/server.mjs) and displays a schedule and history. Data is clearly labelled training-only.

**Pass:** Refresh loads JSON, the two panels populate, a stopped server shows a clear failure, and no false ON AIR status appears.

**Limit:** The streaming lessons use a separate local Icecast/Liquidsoap exercise. This code check does not pretend to be a working broadcast.

## Part 3 (after Lesson 15)

The [visual reference](../demo/index.html) shows the target design. For a **separately deployed and secured** station, run the [read-only release checker](part-3/check-release.py):

```sh
python3 checkpoints/part-3/check-release.py https://<scrubbed-url-domain>
```

**Pass:** HTTPS serves the homepage and a compatible `/api/station` JSON endpoint. Independently verify that admin routes require authentication, the stream is genuine, the site works on phones and the backup/rollback process succeeds.

**Limit:** There is no universal production-ready deployment bundled here. Part 3's code check is a starting point, not proof of a secure or reliable station.

## Visual checks

Compare each result with [the three stage previews](../README.md#stage-previews). Those previews are illustrations, not actual screenshots of a tested build. Capture real desktop/mobile screenshots from your own completed projects.
