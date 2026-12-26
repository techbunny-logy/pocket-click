# Pocket Click — Student Reference & Project Guide

A responsive 3D-printed fidget keychain storefront built with **Separation of Concerns**:
* `index.html` — Structure and content only
* `style.css` — Colors, typography, layout, and keyframe animations
* `script.js` — Interactive carousel and scroll behavior
* `README.md` — Developer instructions and code reference

---

## 1. HTML Tags Reference (`index.html`)

* `<!DOCTYPE html>` — Declares that the document uses modern HTML5.
* `<html lang="en">` — The root container wrapping the entire page; sets language to English.
* `<head>` — Holds invisible browser setup (title, mobile scaling, favicon, CSS link).
* `<meta charset="UTF-8">` — Enables special symbols (`→`, `•`, `©`, `☰`).
* `<meta name="viewport" content="width=device-width, initial-scale=1.0">` — Scales the layout properly on mobile phones and tablets.
* `<link rel="icon" href="images/logo.png">` — Displays your brand logo in the browser tab.
* `<link rel="stylesheet" href="style.css">` — Connects the external CSS file.
* `<header>`, `<section>`, `<footer>` — Semantic tags that organize the page into logical blocks (top bar, hero, carousel, about, footer).
* `<div>` — Generic invisible container used for grouping items for CSS Flexbox or Grid.
* `<h2>` & `<h3>` — Section headings and individual product card titles.
* `<p>`, `<span>`, `<strong>`, `<br>` — Paragraphs, inline styled text wrappers, bold text, and line breaks.
* `<img src="..." alt="...">` — Embeds images with fallback accessibility descriptions.
* `<a href="...">` — Links for smooth scrolling (`#arrivals`) or pre-filled WhatsApp orders (`https://wa.me...`).
* `<button id="...">` — Clickable arrow controls connected to `script.js`.
* `<script src="script.js"></script>` — Loads the external JavaScript file right before `</body>` so all HTML tags load first.

---

## 2. CSS Concepts Reference (`style.css`)

* `@font-face` — Loads local `.ttf` fonts (`Acidrop Demo.ttf` and `Super Bubble.ttf`) from the `fonts/` folder.
* `:root { --bg-light: #F7F5F0; }` — Stores reusable color variables across the entire stylesheet.
* `* { box-sizing: border-box; margin: 0; padding: 0; }` — Global reset so padding stays inside element widths.
* `display: flex` & `display: grid` — Modern layout engines for aligning rows (`top-bar`) and 2-column sections (`bottom-grid`).
* `position: relative` & `position: absolute` — Allows the 4 hero keychains (`orbit-item`) and 3 carousel cards (`arrival-card`) to overlap and move freely.
* `z-index` — Controls layer stacking order (higher numbers sit in front of lower numbers).
* `clamp(min, preferred, max)` — Smoothly scales font sizes and floating images between phone and desktop widths.
* `background-clip: text` + `color: transparent` — Fills text with an oversized diagonal gradient that slides smoothly on `:hover` for the liquid color-change effect.
* `filter: drop-shadow(...)` — Casts a realistic shadow around transparent `.png` edges instead of drawing a square box.
* `@keyframes` & `animation` — Creates continuous floating (`floatA`, `floatB`), wind-blown text sway (`windFloatTop`, `windFloatBottom`), and bottom collage motion.
* `:hover` & `:active` — Triggers hover color sweeps and tactile switch-press shrinking (`scale(0.88)`) when clicked.
* `@media (max-width: 820px)` — Responsive rules that adjust sizes and stack columns on tablets and mobile phones.

---

## 3. JavaScript Concepts Reference (`script.js`)

* `document.querySelectorAll('.arrival-card')` — Selects all 3 product cards so JavaScript can control them as a list.
* `let activeIndex = 1` — Tracks which card (`0`, `1`, or `2`) is currently spotlighted in the center.
* **Modulo Operator (`% 3`)** — Loops numbers cleanly (`0 → 1 → 2 → 0`) for infinite carousel rotation.
* `classList.add()` / `classList.remove()` — Swaps `pos-left`, `pos-center`, and `pos-right` classes so CSS `transition` slides the cards smoothly.
* `setInterval()` & `clearInterval()` — Auto-rotates cards every 3.5 seconds and pauses when the user hovers their mouse over the stage.
* `IntersectionObserver` — Detects when the user scrolls down to the About section and adds `.is-visible` to fade it in.
* `window.addEventListener('scroll', ...)` — Calculates scroll position to drift the giant `CLICKS` watermark sideways.

---

## 4. Quick Setup Checklist

1. Replace `60123456789` in `index.html` with the owner's real WhatsApp number (keep `60` in front, no `+`).
2. Verify every filename in `images/` and `fonts/` matches the exact spelling and capitalization in the code.
3. Drag the `pocket-click/` folder to **Netlify Drop** to get a free live link.
