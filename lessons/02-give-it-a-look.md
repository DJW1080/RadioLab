# 02: Give It a Look
**Build:** A responsive radio faceplate. **Learn:** CSS, layout, accessibility.

1. Copy your Project 01 folder to `radiolab-02`.
2. Add a `<main>` around the player content and a `<section class="panel">` around the controls.
3. Add this CSS to the existing `<style>`:

```css
.panel { padding: 1.5rem; border: 1px solid #4c6475; border-radius: 1rem; background: #1b2b3b; box-shadow: 0 12px 30px #0005; }
button { min-height: 44px; background: #56e4e8; color: #10202c; }
@media (max-width: 480px) { body { margin: 1rem auto; } .panel { padding: 1rem; } }
```

4. Reload at desktop and phone widths. Use browser responsive mode.
5. **Test:** No horizontal scrolling at 320px; buttons can be focused by keyboard.
6. **Remix:** Design a 1980s hi-fi, neon console or minimalist radio. Keep contrast readable.

**Done when:** Your controls fit a narrow screen and have a visible keyboard focus indicator.
