# Motion-kit
Pure-CSS animation toolkit for loading and feedback states: spinner, progress bar, skeleton shimmer, button feedback and SVG success tick, with prefers-reduced-motion support.
# MotionKit - CSS Animation Toolkit for Loading and Feedback States

**Case Study No. 147 | Web Fundamentals (HTML, CSS, JS) | ITM Skills University**

MotionKit is a small kit of pure-CSS animations (spinner, progress bar, skeleton cards, button feedback and a success tick) shown on a mock travel search page. JavaScript only switches the page between `idle`, `loading`, `loaded` and `error` after a simulated 2-second delay.

## Run it

No build step. Open `index.html` in a browser, or use the VS Code "Live Server" extension.

## Project structure

```
motionkit/
  index.html
  css/style.css
  js/app.js
  README.md
```

## How it works

1. The user clicks **Search stays**.
2. `search()` calls `setState("loading")`, which sets `data-state="loading"` and `aria-busy="true"` on the results region and disables the button.
3. `fetchStays()` returns a Promise that resolves after 2 seconds, or rejects with a 20% chance.
4. On success the state becomes `loaded`, on failure it becomes `error` (with a **Try again** button).
5. CSS reads `data-state` and decides which component to show. JS never touches styles.

## Task checklist

| Task | Where it is |
|---|---|
| Q7 Spinner and indeterminate progress bar | `@keyframes spin` and `@keyframes slide` (transform only) |
| Q8 Skeleton cards with shimmer | `.sk::after` with `@keyframes shimmer`, shown only while `data-state="loading"` |
| Q9 Button feedback | `.btn` hover, `:focus-visible`, `:active`, `:disabled` using `transition` |
| Q10 Success tick | SVG `circle` and `path` with `stroke-dasharray` / `stroke-dashoffset` and `@keyframes draw` |
| Q11 State switch | `setState()` and the Promise in `js/app.js`; updates `aria-busy` and the visible message |
| Q12 Reduced motion | `@media (prefers-reduced-motion: reduce)` at the end of `style.css` |

## Accessibility

- The results region uses `aria-busy="true"` while loading.
- A visually hidden `role="status"` paragraph announces "Loading results" to screen readers.
- Skeleton and decorative elements use `aria-hidden="true"`.
- The error panel uses `role="alert"`.
- The button has a visible `:focus-visible` outline, and a skip link is provided.
- Colour contrast meets WCAG AA for text.

## How to test reduced motion (Q12)

**Chrome or Edge DevTools:** press F12, then Ctrl+Shift+P, type "Emulate CSS prefers-reduced-motion", choose **reduce**, and click Search.

**Operating system:**
- Windows: Settings > Accessibility > Visual effects > Animation effects (off)
- macOS: System Settings > Accessibility > Display > Reduce motion
- Android: Settings > Accessibility > Remove animations

What changes: the spinner becomes a static ring that gently fades, the progress bar becomes a full bar that fades, the shimmer is replaced by a slow opacity pulse, and the tick appears already drawn with a fade. A note on the page also shows whether reduced motion is on.

Tip: tick "Force the error state" on the page to see the error panel without waiting for the 20% chance.

## Performance rule

Every animation changes only `transform` or `opacity`. The progress bar slides with `translateX` instead of changing `width`, and the button hover is an overlay whose `opacity` changes rather than a colour change.

## Analytical questions

**Task 13 - Why are transform and opacity cheaper than layout properties?**
Changing `width`, `height`, `top` or `left` forces the browser to recalculate layout (reflow) for that element and often its neighbours, then repaint, all on the main thread. `transform` and `opacity` do not affect layout. The browser can promote the element to its own compositor layer and let the GPU move or fade it, which keeps animation smooth at about 60 frames per second.

**Task 14 - Transition vs animation, and where each was used**
A **transition** moves between two states when something triggers it, such as hover, focus or a class change, and it runs once. A **`@keyframes` animation** runs by itself, can have many steps and can repeat. In this project transitions are used for the button (hover, active, disabled), and keyframe animations are used for the spinner, progress bar, skeleton shimmer, success tick and the error fade-in.

**Task 15 - Why can a skeleton feel faster than a spinner?**
A skeleton shows the layout of the page straight away, so users see that content is on its way and know roughly what it will look like. This gives a sense of progress and reduces perceived waiting time, while a spinner gives no information about what is loading. The real loading time is the same, but the wait feels shorter.

## Technologies

HTML5, CSS3 (custom properties, Grid, keyframes, transitions, media queries), vanilla JavaScript (Promise, async/await, setTimeout). No libraries, no GIFs.

## Publish on GitHub

```
git init
git add .
git commit -m "MotionKit: CSS animation toolkit"
git branch -M main
git remote add origin https://github.com/<your-username>/motionkit.git
git push -u origin main
```

Optional: in the repo, go to Settings > Pages and publish the `main` branch for a live demo link.
