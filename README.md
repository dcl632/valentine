# For My Beloved - Digital Gift

This is a personalized, interactive digital gift for your girlfriend. It features a "Hold to Open" unboxing experience followed by a beautiful, beating particle heart animation (inspired by the "Lighter and Princess" / Lý Tuân heart code).

## Features
- **Interactive Unboxing:** Hold the mouse (or touch screen) to open the gift.
- **Particle Heart Animation:** A dynamic, pulsing heart made of thousands of particles.
- **Customizable Message:** Shows "Chao ❤️ [Name]".
- **Background Music:** Supports adding a romantic audio track.

## How to Run Locally
1. Simply open the `index.html` file in any modern web browser.
   - Note: Some browsers might block the audio autoplay or module loading if opened directly as a file. It is best to run a local server if possible (e.g., `python3 -m http.server`), but direct opening usually works for the animation.

## How to Customize
1. **Change Names:**
   - Open `index.html`.
   - Find the line `<div id="heart-text" class="center-text">Chao ❤️ Chao's GF</div>`.
   - Change "Chao's GF" to your girlfriend's actual name.

2. **Change Music:**
   - Replace the `src` in the `<audio>` tag in `index.html` with a link to her favorite song (MP3 format).
   - Currently, it uses a placeholder.

## Deployment
To send this to her as a link:
1. Upload these files (`index.html`, `css/`, `js/`) to a free hosting service like **GitHub Pages**, **Vercel**, or **Netlify**.
2. Share the generated URL with her!
