// A safe, local demonstration tone. This is not a live broadcast.
const button = document.querySelector('#play');
const status = document.querySelector('#status');
const slider = document.querySelector('#volume');
let audioContext, oscillator, gain;
async function stop() {
  button.disabled = true;
  try { oscillator?.stop(); } catch {}
  oscillator?.disconnect();
  await audioContext?.close().catch(() => {});
  oscillator = gain = audioContext = undefined;
  button.textContent = '▶'; button.setAttribute('aria-label', 'Play demonstration tone');
  status.textContent = 'Stopped'; button.disabled = false;
}
button.addEventListener('click', async () => {
  if (audioContext) return stop();
  button.disabled = true;
  try {
    const AudioEngine = window.AudioContext || window.webkitAudioContext;
    if (!AudioEngine) throw new Error('Web Audio unavailable');
    audioContext = new AudioEngine();
    oscillator = audioContext.createOscillator();
    gain = audioContext.createGain();
    oscillator.type = 'sine'; oscillator.frequency.value = 220;
    gain.gain.value = Number(slider.value) / 3000;
    oscillator.connect(gain).connect(audioContext.destination);
    await audioContext.resume(); oscillator.start();
    button.textContent = 'Ⅱ'; button.setAttribute('aria-label', 'Stop demonstration tone');
    status.textContent = 'Demo tone playing';
  } catch (error) {
    await stop(); status.textContent = error.message;
  } finally { button.disabled = false; }
});
slider.addEventListener('input', () => { if (gain) gain.gain.value = Number(slider.value) / 3000; });
