# 10: The Programme Guide
**Build:** A schedule display. **Learn:** JSON, time zones, rendering.

Create `schedule.json`:

```json
{"timeZone":"Australia/Melbourne","shows":[{"title":"Morning Signal","start":"08:00"},{"title":"Night Shift","start":"22:00"}]}
```

Create a page with `<ul id="shows"></ul>` and this script:

```html
<script type="module">
const response = await fetch('./schedule.json');
if (!response.ok) throw new Error('Schedule unavailable');
const data = await response.json();
const list = document.querySelector('#shows');
for (const show of data.shows) {
  const item = document.createElement('li');
  item.textContent = `${show.start} — ${show.title}`;
  list.append(item);
}
</script>
```

Serve the directory locally with `python3 -m http.server 8080 --bind 127.0.0.1` so `fetch()` can load JSON.

**Test:** Both shows appear. **Remix:** Add a third show and display the station time zone. This is a display only; it does not start audio automatically.

## ✅ Part 2 completed code check

Compare your result with the [complete Part 2 local station example](../checkpoints/part-2/index.html), its [Node.js API](../checkpoints/part-2/server.mjs), and the [Part 2 target preview](../docs/previews/part-2.svg).

From the repository root:

```sh
node checkpoints/part-2/server.mjs
```

Open `http://<scrubbed-url-domain>/%60 and use Refresh. Follow the [Part 2 verification checklist](../checkpoints/README.md#part-2-after-lesson-10). This is training data, not a claimed live stream.
