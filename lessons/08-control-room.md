# 08: The Control Room
**Build:** A read-only local status API. **Learn:** Node.js HTTP and JSON.

Create `status.mjs`:

```js
import { createServer } from 'node:http';
const started = Date.now();
createServer((req, res) => {
  if (req.url !== '/status') { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify({ mode: 'training', uptimeSeconds: Math.floor((Date.now()-started)/1000) }));
}).listen(4174, '127.0.0.1', () => console.log('Training API on localhost:4174'));
```

Run `node status.mjs`. Open `http://<scrubbed-url-domain>/status%60 and observe the JSON. This intentionally reports **training**, not a real transmitter state.

**Test:** `/status` returns JSON; other routes return 404. **Remix:** Display uptime on a separate webpage.

**Safety:** Do not add public start/stop endpoints or expose the test API to the network.
