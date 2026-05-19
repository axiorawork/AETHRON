<div align="center">
  <img src="public/sequence1/ezgif-frame-001.jpg" alt="AETHRON 3D Cinematic Experience" width="100%" />

  <h1>AETHRON</h1>
  <p><strong>A Pure Cinematic 3D Scrollytelling Experience</strong></p>
</div>

<br />

AETHRON is a futuristic 3D web experience that pushes the boundaries of digital storytelling. Instead of traditional web sections, this project utilizes a massive, single-page scroll container (`1500vh`) to fluidly scrub through over 560 pre-rendered 3D frames, creating an unbroken, cinematic movie entirely controlled by the user's scroll.

Built to emulate the premium, ultra-smooth product reveals seen on high-end tech sites (like Apple's AirPods pages), AETHRON blends immersive visual art with advanced frontend engineering.

## ✨ Features

- **Pure Cinematic Scrollytelling:** No rigid layout blocks. The entire page is a fluid 3D cinematic animation linked directly to your scroll wheel.
- **Three-Part Narrative Sequence:** Seamlessly interpolates between three distinct 3D environments:
  - *Sequence 1:* Approaching the giant golden door.
  - *Sequence 2:* Exploring the futuristic luxury corridor.
  - *Sequence 3:* Driving a futuristic supercar toward a sci-fi city.
- **High-Performance Canvas Engine:** Uses the HTML5 Canvas API coupled with `requestAnimationFrame` for buttery-smooth 60fps rendering.
- **Dynamic Preloading System:** Custom hooks to intelligently load sequence frames before initiating the experience.
- **Hardware-Accelerated Blending:** Flawless crossfades between the three image sequences using Framer Motion and optimized overlapping opacities.

## 🛠️ Technology Stack

- **Framework:** [Next.js 15 (App Router)](https://nextjs.org/)
- **Core Engine:** HTML5 `<canvas>`, Vanilla JS
- **Scroll Interpolation:** [Lenis](https://lenis.darkroom.engineering/) (Virtual Scroll)
- **Animation Orchestration:** [Framer Motion](https://www.framer.com/motion/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)

## 🚀 Getting Started

To run this futuristic experience locally:

### 1. Clone the repository
```bash
git clone https://github.com/yourusername/aethron-3d.git
cd aethron-3d
```

### 2. Install dependencies
```bash
npm install
# or yarn install, pnpm install
```

### 3. Provide Image Sequences
*(Note: Due to the size of hundreds of high-res 3D frames, they are managed in the `public/` folder).*
Ensure you have three sequence folders containing your `.jpg` or `.webp` frames:
- `public/sequence1/`
- `public/sequence2/`
- `public/sequence3/`

### 4. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to experience the journey.

## 🧠 Architecture Highlights

- **Overcoming Framer Motion + Lenis Limitation:** Standard `useScroll` from Framer Motion doesn't natively capture Lenis virtual scroll ticks. The engine solves this by wiring Lenis's `onProgress` callback directly into a Framer `useMotionValue`, perfectly syncing the canvas redraw loop to the virtual scroll inertia.
- **Retina-Ready Object Cover:** The canvas automatically scales via `window.devicePixelRatio` to guarantee crisp rendering on 4K/Retina displays, maintaining cinematic framing via a custom `object-cover` scaling algorithm.

---
*Designed as a visionary interactive art piece. Not affiliated with a real-world brand.*
