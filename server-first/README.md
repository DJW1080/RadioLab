# RadioLab: Server-first build path

**Build the station gradually, on one dedicated Ubuntu Server, from an empty machine to a RadioLab-branded version of the L8Nite TX feature set.** Do not install the production application as a shortcut: each stage should teach and integrate one real component, with a complete code checkpoint.

This is the new recommended **full replica** path. The existing 15 browser and concept lessons remain available as supplementary exercises. The [target appearance](../docs/finished-station.md) stays the same.

## Build order

| Stage | What gets added | Completion check | Status |
| --- | --- | --- | --- |
| 00. [Ubuntu foundation](00-ubuntu-foundation.md) | Dedicated Ubuntu 24.04 VM, SSH, updates, project workspace | Server reachable over SSH, baseline recorded, no broadcast ports exposed | **Written** |
| 01. Web server | Nginx, local static RadioLab page | Local HTTP responds and serves the page | Planned |
| 02. First stream | Icecast and FFmpeg source | Local listener hears licensed sample audio | Planned |
| 03. Automation | Liquidsoap, music library, rotation | Tracks advance without manual intervention | Planned |
| 04. Control room | Node.js backend, read-only status, then protected controls | Correct live state and authenticated commands | Planned |
| 05. Full studio | Uploads, playlists, scheduling, mic and DJ handover | Complete isolated functional tests | Planned |
| 06. Listener delivery | FLAC relay, now playing, history and responsive player | Desktop and mobile delivery verified | Planned |
| 07. Public release | DNS, HTTPS, deployment, backup and recovery | Full system and rollback tested | Planned |
| 08. Visual finish | RadioLab branding and target studio/player design | Real desktop and mobile screenshots compared to reference | Planned |

Every stage will contain: prerequisites, **commands labelled by machine**, complete final configuration files, a test with expected results, troubleshooting, and a checkpoint. **Only Stage 00 is fully written at present.** Do not mistake the roadmap for installed functionality.

## Rules for the build

- Use a **fresh VM or separate host**. The existing L8Nite TX installer uses fixed systemd units, ports and paths and must never be run on the live production host for this course.
- Keep the same course workspace and extend it stage by stage rather than creating disconnected demonstrations.
- Use original or appropriately licensed audio, no copied production credentials, and no public microphone or transmitter control endpoints.
- Confirm a stage works before moving on. Record versions, outputs, and any deliberate deviations.
- Do not claim a station is live until audio delivery is verified.

**Reference implementation:** [L8Nite TX](https://<scrubbed-url-domain>/DJW1080/L8NiteTX). Its architecture is the target, but learners assemble the parts themselves.
