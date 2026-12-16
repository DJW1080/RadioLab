# 07: The Music Machine
**Build:** Automatic track rotation. **Learn:** Liquidsoap sources and playlists.

On your isolated Ubuntu test VM, install Liquidsoap. Place two licensed recordings in a private `music/` directory. Create `rotation.liq`:

```liquidsoap
settings.log.stdout := true
music = playlist(mode="randomize", "music/")
output.icecast(%mp3(bitrate=128), host="127.0.0.1", port=8000,
  password="YOUR_SOURCE_PASSWORD", mount="/rotation.mp3", fallible=true, music)
```

Check the installed Liquidsoap version and type-check the script before starting. Adjust relative paths for your working directory and keep credentials out of version control. Stop the FFmpeg source from Project 06 if needed.

**Test:** Hear multiple tracks; remove the music only after stopping the source; inspect the service logs for unavailable audio.

**Remix:** Try ordered playback, then random playback. Explain why a source that runs out of audio may disconnect.
