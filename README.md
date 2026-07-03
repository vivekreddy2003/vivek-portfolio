# 🛡️ Vivek Reddy Solipeta - Automation Test Engineer Portfolio

A premium, high-performance, single-page developer portfolio website tailored for **Vivek Reddy Solipeta** (Automation Test Engineer & Data Science graduate). Featuring a modern glassmorphism cyberpunk layout, custom particle canvas simulations, interactive card spotlights, and full responsiveness.

## 🚀 Live Site
*   **Production Deployment:** [https://vivek-portfolio-sable-rho.vercel.app](https://vivek-portfolio-sable-rho.vercel.app)
*   **GitHub Code Repository:** [https://github.com/vivekreddy2003/vivek-portfolio](https://github.com/vivekreddy2003/vivek-portfolio)

---

## 🛠️ Tech Stack & Architecture
To guarantee a **100/100 Lighthouse performance score**, zero bundle overhead, and immunity to package rot, this site is built purely on vanilla web technologies:
1.  **HTML5:** Structured semantic markup with microdata for SEO indexing.
2.  **CSS3:** Curated HSL neon color variables, custom media query layout grids, drifting background ambient keyframe animations, and scroll progress tracking.
3.  **Vanilla ES6 JavaScript:** Light, high-performance handlers for coordinate-based card spotlights, spring-interpolated cursors, and typewriter intervals.
4.  **Interactive Canvas Particles:** Custom-drawn particle mesh network that dynamically links nodes and attracts nodes to the mouse pointer coordinates.
5.  **Lucide Icons:** Premium, modern vector assets loaded efficiently.

---

## ✨ Interactive Design Features
*   **Drifting Ambient Glow:** Indigo, cyan, and rose color blobs float in the background to build depth.
*   **Custom Follower Cursor:** A rubbery follower ring that chases the pointer using a spring-lerp interpolation loop, expanding dynamically over links.
*   **Mouse-Tracking Card Spotlights:** Passes coordinates to CSS custom properties on card hovers to render relative glowing gradients.
*   **Scroll Progress Indicator:** A thin glowing indicator line showing viewport depth at the top of the header.
*   **Mock Cryptography Relay Form:** Handles submissions by initiating a simulated local data encryption sequence and generating a transaction hash.

---

## 📂 File Structure
*   `index.html` - Page layout, semantic sections (Hero, About, Skills, Projects, Certifications, Experience, Contact).
*   `style.css` - Custom styling tokens, layouts, animations, and media queries.
*   `script.js` - Typewriter, canvas particles, cursor physics, card spotlights, and navigation tracking.
*   `vercel.json` - Production headers configuring immediate revalidation cache rules on files.
*   `screenshot.js` - A Playwright browser script to test page loading and capture a full-page render.

---

## 💻 Local Setup & Development

### 1. Serve the Page Locally
To spin up a local development server, run:
```bash
npx http-server -p 8080
```
Open **`http://localhost:8080`** in your browser.

### 2. Run Playwright Automated Tests
To run the automated browser script and capture a visual regression screenshot in headed mode:
1.  Install dependencies:
    ```bash
    npm install
    ```
2.  Execute the headed browser run:
    ```bash
    node screenshot.js
    ```
