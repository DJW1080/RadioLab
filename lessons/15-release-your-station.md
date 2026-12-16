# 15: Release Your Station
**Build:** A repeatable release checklist. **Learn:** Git, tests, backups, rollback.

Before sharing a learning station:

1. Put code in your own repository; exclude credentials, private keys, recordings without redistribution rights and runtime state.
2. Write a README stating prerequisites, supported environment and how to run locally.
3. Test the player at narrow and wide screen sizes, keyboard-only, and with the stream unavailable.
4. Type-check or validate each configuration file using its installed tool.
5. Run existing automated tests and record results, including failures.
6. Back up configuration and media separately, with a tested restore path.
7. Stage updates on a test instance before touching a live station.
8. Record the release commit and how to roll back.

**Test:** Another learner can follow your README on a clean test machine without asking for your credentials.

**Final challenge:** Give your station a name, a logo, a short programme guide and a demo recording you have permission to share. Publish a screenshot and a short explanation of the signal path.

Congratulations. You've built a player, explored audio and web services, and learned how to operate a station responsibly.
