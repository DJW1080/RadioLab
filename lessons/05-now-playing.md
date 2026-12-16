# 05: Now Playing
**Build:** Track details for a local player. **Learn:** Audio element events, metadata UI.

Continue the player you've built through Projects 01–04. For a recording you own or can legally use, add:

```html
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

**Remix:** Add cover art with meaningful alt text. Local audio is not a shared live broadcast.

## ✅ Part 1 completed code check

Compare your work with the [complete Part 1 reference player](../checkpoints/part-1/index.html) and the [Part 1 target preview](../docs/previews/part-1.svg). The reference has a responsive layout, example artwork/metadata, tone playback, mute, volume and waveform. Open it directly in your browser and verify the tests in the [checkpoint guide](../checkpoints/README.md#part-1-after-lesson-05).

**Pass when:** Play, Stop, Mute, Volume and waveform work, and the layout fits a 320px screen.
