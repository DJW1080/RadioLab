# 15: Release Your Station
**Build:** A repeatable release checklist. **Learn:** Git, tests, backups and rollback.

Before sharing a learning station:

1. Put code in your own repository; exclude credentials, private keys, recordings without redistribution rights and runtime state.
2. Write a README stating prerequisites, supported environment and how to run locally.
3. Test the player at narrow and wide screen sizes, keyboard-only, and with the stream unavailable.
4. Validate configuration files using their installed tools.
5. Run automated tests and record results, including failures.
6. Back up configuration and media separately, with a tested restore path.
7. Stage updates on a test instance before touching a live station.
8. Record the release commit and how to roll back.

**Test:** Another learner can follow your README on a clean test machine without needing your credentials.

**Final challenge:** Give your station a name, logo, programme guide and a demo recording you can legally share. Publish a screenshot and a signal-path explanation.

## ✅ Part 3 completed code check

Compare the finished layout with the [RadioLab visual reference](../demo/index.html) and the [Part 3 target preview](../docs/previews/part-3.svg).

For your **own deployed HTTPS station**, run the [read-only release checker](../checkpoints/part-3/check-release.py):

```sh
python3 checkpoints/part-3/check-release.py https://<scrubbed-url-domain>
```

Follow the [Part 3 verification checklist](../checkpoints/README.md#part-3-after-lesson-15) for authenticated studio access, genuine audio, phone layout, backup and rollback. The checker is not a substitute for those tests and is not a turnkey deployment.

Congratulations. You've built a player, explored audio and web services, and learned how to operate a station responsibly.
