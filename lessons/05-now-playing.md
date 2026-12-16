# 05: Now Playing
**Build:** Track details for a local player. **Learn:** Audio element events, metadata UI.

Create a new scratch page (separate from the oscillator exercises). Use your own recording or one you have permission to play, named `demo.mp3`:

```html
<h1>My Radio</h1>
<audio id="player" controls src="demo.mp3"></audio>
<p id="title">Demo recording</p>
<p id="clock">0:00</p>
<script>
const audio = document.querySelector('#player');
const clock = document.querySelector('#clock');
function fmt(t) { return Number.isFinite(t) ? `${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}` : '0:00'; }
audio.addEventListener('timeupdate', () => { clock.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`; });
</script>
```

**Test:** Time updates as the file plays; unknown duration never displays `NaN`.

**Remix:** Add a cover image with useful alt text. **Important:** A local audio file is not a shared live broadcast.
