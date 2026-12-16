# Project 01: First Transmission

**Goal:** Build a webpage that produces sound when you press Play and stops when you press Stop.

**You'll learn:** HTML buttons, a little JavaScript, and the browser's Web Audio API.

**You'll need:** A modern browser and a text editor. No account, internet connection, music files or server required after you have this lesson.

## 1. Make your first player

Create a folder called `radiolab-01` and save the following as `index.html` inside it:

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>RadioLab | First Transmission</title>
  <style>
    body { font: 1.1rem/1.5 system-ui, sans-serif; margin: 2rem auto; padding: 0 1rem; max-width: 36rem; background: #101923; color: #f1f6fb; }
    button { font: inherit; padding: .65rem 1.2rem; margin-right: .5rem; border: 0; border-radius: .5rem; cursor: pointer; }
    button:focus-visible { outline: 3px solid #4fe2e8; outline-offset: 3px; }
    button:disabled { opacity: .55; cursor: default; }
  </style>
</head>
<body>
  <h1>RadioLab: First Transmission</h1>
  <p>Press Play to generate a quiet test tone. Turn down your device volume first.</p>
  <button id="play" type="button">Play</button>
  <button id="stop" type="button" disabled>Stop</button>
  <p id="status" role="status">Ready</p>
  <script>
    const play = document.querySelector('#play');
    const stop = document.querySelector('#stop');
    const status = document.querySelector('#status');
    let context;
    let oscillator;
    let gain;

    play.addEventListener('click', async () => {
      play.disabled = true;
      try {
        const AudioEngine = window.AudioContext || window.webkitAudioContext;
        if (!AudioEngine) throw new Error('Web Audio is not supported here.');
        context = new AudioEngine();
        gain = context.createGain();
        gain.gain.value = 0.03;
        oscillator = context.createOscillator();
        oscillator.type = 'sine';
        oscillator.frequency.value = 220;
        oscillator.connect(gain);
        gain.connect(context.destination);
        await context.resume();
        oscillator.start();
        stop.disabled = false;
        status.textContent = 'Transmitting a test tone';
      } catch (error) {
        if (context) await context.close().catch(() => {});
        context = oscillator = gain = undefined;
        play.disabled = false;
        status.textContent = error.message;
      }
    });

    stop.addEventListener('click', async () => {
      stop.disabled = true;
      oscillator?.stop();
      oscillator?.disconnect();
      await context?.close().catch(() => {});
      context = oscillator = gain = undefined;
      play.disabled = false;
      status.textContent = 'Stopped';
    });
  </script>
</body>
</html>
```

## 2. Try it

Open `index.html` in your browser. Turn the device volume down, then press **Play**. You should hear a soft steady tone. Press **Stop** and it should end. Press Play again to create a new audio session.

If you hear nothing, check that your device isn't muted and that the browser permits audio after a button press. The status message should tell you whether the player started.

## 3. What happened?

- HTML creates the buttons and text.
- JavaScript responds to your clicks.
- `AudioContext` connects audio processing to the speakers.
- The oscillator generates a tone; the gain node keeps it quiet.
- Stop closes the audio session and frees its resources.

This is **not yet internet radio**. It is your first working audio circuit inside a browser.

## 4. Make it yours

Try changing the heading, background colour, or `oscillator.frequency.value` (for example, from `220` to `330`). Keep the gain low. What changes when you switch `oscillator.type` from `sine` to `triangle`?

**Challenge:** Add a line of text that displays the tone frequency while playing.

**Done when:** Play makes sound, Stop silences it, and you can explain what the oscillator and gain do.

**Next:** Project 02 will turn this simple experiment into a station-style player interface.
