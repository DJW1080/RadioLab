# 09: You're On Air
**Build:** A local microphone monitor. **Learn:** Browser permissions and gain mixing.

Create a new HTML page with a button `<button id="start">Enable monitor</button>` and `<button id="stop" disabled>Stop monitor</button>`. Add:

```html
<script>
let stream, context, source, gain;
const start = document.querySelector('#start');
const stop = document.querySelector('#stop');
start.onclick = async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({audio:true});
    context = new AudioContext();
    source = context.createMediaStreamSource(stream);
    gain = context.createGain(); gain.gain.value = 0;
    source.connect(gain).connect(context.destination);
    start.disabled = true; stop.disabled = false;
  } catch (error) { alert('Microphone unavailable: ' + error.message); }
};
stop.onclick = async () => {
  stream?.getTracks().forEach(track => track.stop());
  await context?.close(); start.disabled = false; stop.disabled = true;
};
</script>
```

Run the page on localhost or HTTPS. **The monitor gain is deliberately zero** to avoid speaker feedback. Use headphones and deliberately raise gain only if you understand the feedback risk.

**Test:** Permission prompt appears; Stop releases the microphone indicator. **Remix:** Add a meter from an analyser node without making the microphone audible.
