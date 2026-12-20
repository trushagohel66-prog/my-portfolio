# A Midnight Birthday Surprise

An interactive, multi-section birthday surprise website crafted with **HTML5, CSS3, and Vanilla JavaScript** — designed around a romantic midnight blue, burgundy, rose red, lavender, and rose-gold glassmorphism aesthetic.

> **Important Note on the Password Gate:** The welcome password screen is a playful surprise reveal gate (client-side JavaScript only), **not** real security. Do not store sensitive or confidential information inside client-side files.

---

## Project Structure

```text
happy_birthday/
├── index.html          # Main multi-section HTML5 document (root entry for GitHub Pages)
├── style.css           # Luxury glassmorphism styling, 3D gift box, cake, envelope & animations
├── script.js           # Central CONFIG object + all interactive logic & canvas engines
├── README.md           # Setup, customization, and GitHub Pages deployment guide
├── images/             # Photo Memory Gallery images (memory-1.jpg ... memory-6.jpg)
├── music/              # Background audio track (birthday-melody.wav)
└── videos/             # Optional personal birthday video clips
```

---

## Interactive Sections Included

1. **Password Welcome Screen** — Glowing input field, show/hide toggle, optional hint reveal, friendly error animation, and smooth unlock transition.
2. **Birthday Introduction** — Personalized hero greeting, birthday date badge, floating hearts/flowers/stars, and smooth navigation.
3. **Floating Background Music Player** — Play/pause, mute/unmute, volume slider, animated equalizer, and collapsible drawer (starts only after user interaction).
4. **Happy Birthday Celebration** — Shimmering display typography, bunting garland, highlight cards, and interactive fireworks/confetti bursts.
5. **Interactive 3D Gift Box** — True CSS 3D gift box with satin ribbons and bow; opens with lid animation and sparkle burst to reveal a custom voucher/surprise.
6. **Photo Memory Gallery & Lightbox** — Filterable cards (`All`, `Celebration`, `Moments`, `Dreams`) with a keyboard-, click-, and swipe-friendly full-screen lightbox.
7. **Special Personal Letter** — Velvet & rose-gold wax-sealed envelope that opens to slide out textured stationery with animated handwritten-style typography.
8. **Interactive Birthday Cake** — Multi-tier frosted cake with 5 clickable candles (extinguish/relight individually or blow out all at once to trigger the birthday wish celebration).
9. **Ambient & Celebration Animations** — Falling flower petals, floating hearts, twinkling stars, cursor sparkles, fireworks, confetti, scroll reveals, and an Atmosphere mode toggle.
10. **Final Surprise & Restart** — Starlit finale reveal (with optional video support) and a **Restart Experience** button that resets every interactive section back to the welcome gate.

---

## How to Open Locally

1. **Quickest Option:** Double-click `index.html` to open it directly in your browser.
2. **Recommended Local Server Option (best for audio/video playback & testing):**
   Open a terminal in the project folder and run:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

Default unlock password: **`starlight`** (editable in `script.js`).

---

## How to Customize Everything

All personal details live at the very top of **`script.js`** inside the `CONFIG` object:

- **Birthday Name & Date:** Edit `CONFIG.recipientName` and `CONFIG.birthdayDate`.
- **Welcome Password & Hint:** Edit `CONFIG.password` and `CONFIG.passwordHint`.
- **Messages, Gift Surprise & Letter:** Edit `CONFIG.heroIntro`, `CONFIG.celebrationMessage`, `CONFIG.celebrationHighlights`, `CONFIG.giftSurprise`, `CONFIG.letter`, and `CONFIG.finalSurprise`.
- **Replace Placeholder Photos:**
  1. Put your personal `.jpg`, `.png`, or `.webp` photos inside the `images/` folder.
  2. Update the `src`, `title`, `date`, `category`, and `caption` entries inside `CONFIG.memories` in `script.js`.
- **Add Your Own Music:**
  1. Place your `.mp3` or `.wav` audio file inside the `music/` folder (e.g., `music/our-song.mp3`).
  2. Update `CONFIG.music.src`, `CONFIG.music.title`, and `CONFIG.music.artist` in `script.js`.
- **Optional Video in the Final Surprise:**
  1. Place an `.mp4` clip inside the `videos/` folder (e.g., `videos/wish.mp4`).
  2. Set `CONFIG.finalSurprise.finalVideo` in `script.js` to `"videos/wish.mp4"`.

---

## How to Publish Free on GitHub Pages

All asset paths in this project are **relative**, and `index.html` sits in the project root, so it works out of the box on GitHub Pages.

### 1. Upload the Project to GitHub
1. Create a new repository on [GitHub](https://github.com) (e.g., `birthday-surprise`).
2. Upload all files and folders (`index.html`, `style.css`, `script.js`, `README.md`, `images/`, `music/`, `videos/`) using either GitHub's **Add file -> Upload files** interface or Git CLI:
   ```bash
   git init
   git add .
   git commit -m "Add birthday surprise website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

### 2. Enable GitHub Pages
1. Open your repository on GitHub and click **Settings**.
2. In the left sidebar, click **Pages**.
3. Under **Build and deployment -> Source**, select **Deploy from a branch**.
4. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and refresh the **Pages** settings page—your live URL (`https://<your-username>.github.io/<your-repo>/`) will appear at the top.
