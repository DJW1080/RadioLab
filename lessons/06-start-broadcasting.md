# 06: Start Broadcasting
**Build:** A local Icecast streaming endpoint. **Learn:** Source vs server vs listener.

Use an isolated Ubuntu test machine or VM. Never experiment on a live station. Install `icecast2` using the Ubuntu package manager and configure its test instance according to its installed documentation. Choose a strong local source password and bind the service to loopback for this exercise. Keep firewall access closed to the internet.

Create a short original or licensed recording. Use FFmpeg as a test source, replacing `YOUR_SOURCE_PASSWORD` with your private test credential:

```sh
ffmpeg -re -stream_loop -1 -i demo.mp3 -vn -c:a libmp3lame -b:a 128k -content_type audio/mpeg -f mp3 icecast://source:YOUR_SOURCE_PASSWORD@127.0.0.1:8000/demo.mp3
```

The example assumes a test Icecast server listening on port 8000 and a file named `demo.mp3` in the current directory. Do not commit passwords to Git.

**Test:** Open the local mount in a browser; stop FFmpeg and observe the source disconnect. If it fails, inspect Icecast's local logs and source credentials.

**Remix:** Draw the signal path: recording → FFmpeg → Icecast → listener.
