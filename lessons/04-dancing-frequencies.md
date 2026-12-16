# 04: Dancing Frequencies
**Build:** A live visualiser. **Learn:** Web Audio analyser, animation and cleanup.

Continue Project 03. Add `<canvas id="scope" width="600" height="120" aria-label="Audio waveform"></canvas>` after the controls. Add `canvas { width:100%; background:#09131d; }` to CSS.

Add these script declarations:

```js
let analyser, animation;
const canvas = document.querySelector('#scope');
const pen = canvas.getContext('2d');
function draw() {
  if (!analyser) return;
  const values = new Uint8Array(analyser.fftSize);
  analyser.getByteTimeDomainData(values);
  pen.clearRect(0, 0, canvas.width, canvas.height);
  pen.strokeStyle = '#56e4e8'; pen.beginPath();
  values.forEach((v, i) => {
    const x = i * canvas.width / (values.length - 1);
    const y = v / 255 * canvas.height;
    if (i === 0) pen.moveTo(x, y); else pen.lineTo(x, y);
  });
  pen.stroke(); animation = requestAnimationFrame(draw);
}
```

In Play, replace `gain.connect(context.destination);` with:

```js
analyser = context.createAnalyser();
analyser.fftSize = 1024;
gain.connect(analyser);
analyser.connect(context.destination);
draw();
```

In Stop, before closing the context, add `cancelAnimationFrame(animation); analyser = undefined;`.

**Test:** Waveform appears while playing and animation stops with audio.

**Remix:** Change stroke colour and analyser size. Discuss the difference between waveform and frequency spectrum.
