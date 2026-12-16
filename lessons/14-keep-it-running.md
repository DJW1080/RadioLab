# 14: Keep It Running
**Build:** A simple health check. **Learn:** Status codes, logs, fault isolation.

Create `health.py`:

```python
from urllib.request import urlopen
from urllib.error import URLError

url = 'http://<scrubbed-url-domain>/status'
try:
    with urlopen(url, timeout=3) as response:
        print('HTTP', response.status, response.read(512).decode())
except (URLError, TimeoutError) as error:
    print('Unavailable:', error)
```

Start the Project 08 API and run `python3 health.py`. Stop the API and run it again.

**Test:** It reports success when running and an understandable error when stopped.

**Repair Bench challenge:** Change the API port but not the health checker. Diagnose the mismatch, then restore the correct configuration. Keep everything on localhost.
