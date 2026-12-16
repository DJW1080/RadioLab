# 03: The Control Desk
**Build:** A volume fader and mute switch. **Learn:** Input events, state, gain.

Start from Project 02. Add this markup beside the buttons:

```html
<label for="level">Volume</label>
<input id="level" type="range" min="0" max="100" value="30">
<button id="mute" type="button" aria-pressed="false">Mute</button>
```

In the existing script, after the `gain` variable declaration, add:

```js
const level = document.querySelector('#level');
const mute = document.querySelector('#mute');
let muted = false;
function applyLevel() {
  if (gain) gain.gain.value = muted ? 0 : Number(level.value) / 1000;
  mute.setAttribute('aria-pressed', String(muted));
}
level.addEventListener('input', applyLevel);
mute.addEventListener('click', () => { muted = !muted; applyLevel(); });
```

Replace `gain.gain.value = 0.03;` in the Play handler with `applyLevel();` (after the gain node is created).

**Test:** Fader changes loudness; mute silences without stopping; unmute restores level. Start with device volume low.

**Remix:** Display the percentage beside the fader. Explain why the fader changes the local gain, not a station's master level.
