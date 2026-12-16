# 11: Give It an Address
**Build:** A locally served site with Nginx. **Learn:** HTTP routing and DNS concepts.

On a disposable Ubuntu VM, install Nginx using the package manager. Put your static player in a test web root. Configure a dedicated test server block bound to `127.0.0.1:8088` with `root` pointing at that directory and `index index.html;`.

```nginx
server {
  listen 127.0.0.1:8088;
  server_name localhost;
  root /srv/radiolab-demo;
  index index.html;
}
```

Copy the file to the Nginx configuration directory appropriate to your VM, enable it, run `sudo nginx -t`, then reload Nginx. Check `curl -I http://<scrubbed-url-domain>/%60.

**Test:** The player loads locally. **Remix:** Sketch how a DNS record maps a hostname to a server address.

**Safety:** No public DNS or firewall changes are required for this lesson.
