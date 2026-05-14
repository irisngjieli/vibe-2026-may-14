# Project Blueprint

## Overview

This project is a simple web application that demonstrates various web technologies. It started as a basic HTML, CSS, and JavaScript project and has been extended to include a random number generator that mimics the Singapore Pools Toto lottery game. It features a responsive design and modern CSS practices, including a dual-theme UI.

## Implemented Features

### Initial Version
*   A simple `index.html` file with a title.
*   A `style.css` file for basic styling.
*   A `main.js` file for JavaScript logic.

### Toto-Style Random Number Generator
*   **HTML:** A section in `index.html` with a title, a display area for 6 numbers, and a button to generate new numbers.
*   **JavaScript:** Logic in `main.js` to generate 6 unique random numbers between 1 and 49 and display them when the button is clicked.
*   **CSS:** Styles in `style.css` for the random number generator section, including a card-like appearance, button styling, and typography. The numbers are displayed in individual circles to mimic the look of lottery balls.

### Day and Night Version (Theme Switcher)
*   **CSS Variables:** Refactored `style.css` to use CSS variables for all colors, shadows, and textures.
*   **Themes:** Defined a "Day" (light) theme as default and a "Night" (dark) theme via `[data-theme="dark"]`.
*   **Night Mode Aesthetics:** Night mode features a deep navy palette (`#0f172a`), subtle noise texture, glow effects for balls, and soft deep shadows for a premium feel.
*   **Theme Toggle:** Added a floating toggle button in the top-right corner to switch between themes.
*   **Persistence:** The user's theme preference is saved in `localStorage` and restored on page load.
*   **Typography:** Switched to the 'Inter' font family for a more modern and readable look.

## Current Plan

No active tasks. The application is currently feature-complete according to the latest requests.
