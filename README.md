# RadioLab

**Build. Experiment. Broadcast.**

Build the station pictured in our [design brief](docs/finished-station.md), one working stage at a time. RadioLab is a separate educational project inspired by [L8Nite TX](https://<scrubbed-url-domain>/DJW1080/L8NiteTX). All show names, tracks, timing and artwork in the target design are illustrative mock content, not a live broadcast.

## See the finished design

**[Open the runnable visual demo](demo/index.html)** and follow the **[build-along map](docs/build-along.md)** to reproduce its layout. The demo includes a quiet locally generated test tone, not a real radio feed. To run locally, from the repository root use `python3 -m http.server 8080 --bind 127.0.0.1` and open `/demo/` on localhost.

## Stage previews

These are **illustrative SVG design checkpoints**, not captured screenshots of running software. Real screenshots should replace them after each stage is built and tested.

### Part 1: Build the player
![Part 1 target preview](docs/previews/part-1.svg)

1. [First Transmission](lessons/01-first-transmission.md)
2. [Give It a Look](lessons/02-give-it-a-look.md)
3. [The Control Desk](lessons/03-control-desk.md)
4. [Dancing Frequencies](lessons/04-dancing-frequencies.md)
5. [Now Playing](lessons/05-now-playing.md)

**Checkpoint:** Responsive player with artwork, metadata, controls and visualiser. Local audio is sufficient.

### Part 2: Build the station
![Part 2 target preview](docs/previews/part-2.svg)

6. [Start Broadcasting](lessons/06-start-broadcasting.md)
7. [The Music Machine](lessons/07-music-machine.md)
8. [The Control Room](lessons/08-control-room.md)
9. [You're On Air](lessons/09-youre-on-air.md)
10. [The Programme Guide](lessons/10-programme-guide.md)

**Checkpoint:** Same player with local stream, schedule, history and separate local studio.

### Part 3: Go live
![Part 3 target preview](docs/previews/part-3.svg)

11. [Give It an Address](lessons/11-give-it-an-address.md)
12. [Secure the Studio](lessons/12-secure-the-studio.md)
13. [The Listening Room](lessons/13-listening-room.md)
14. [Keep It Running](lessons/14-keep-it-running.md)
15. [Release Your Station](lessons/15-release-your-station.md)

**Checkpoint:** Responsive listening site, HTTPS, protected studio and verified recovery.

## Learn by building

Keep one evolving project, test each stage, and compare it to the preview. Use original or properly licensed audio, keep credentials out of Git and keep all exercises isolated from live broadcast services. The [finished-station specification](docs/finished-station.md) defines the design and acceptance checks.

Created by Dean John Weiniger.
