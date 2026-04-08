# 🗓️ Interactive Wall Calendar

A premium, tactile wall-style calendar built with **Next.js 15 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **React Three Fiber**. This project features a sophisticated "Warm Cream & Stone" aesthetic with dynamic seasonal themes and glassmorphic UI elements.

**[View Repository](https://github.com/rajesh08114/Interactive-Calendar.git)**

---

## ✨ Key Features

-   **Dynamic Seasonal Themes**: The entire application's color palette (backgrounds, accents, and gradients) automatically shifts to match the seasonal vibe of the current month.
-   **Premium Glassmorphism**: High-end UI with backdrop blurs, translucent borders, and soft floating shadows for a modern, tactile feel.
-   **Motivational Visuals**: Each month features high-quality, curated AVIF imagery designed to inspire and delight.
-   **Interactive Range Selection**: Select dates with a smooth "idle -> selecting -> selected" flow, complete with hover previews.
-   **Persistent Notes System**: Add, update, and delete notes for any date range. Features a dedicated, collapsible notes panel with `localStorage` persistence.
-   **Theme-Aware Excellence**: Full support for Light, Dark, and System modes with a blocking script to prevent Flash of Unstyled Content (FOUC).
-   **Responsive & Resilient**: Fully optimized for everything from mobile swipes to ultra-wide desktop monitors.
-   **Three.js Hero Scene**: Subtle 3D particle depth effects behind the main month imagery for added visual texture.

## 🚀 Tech Stack

-   **Framework**: Next.js 15 (App Router)
-   **Styling**: Tailwind CSS v4 (using `@variant` and `color-mix` features)
-   **Animations**: Framer Motion & GSAP
-   **3D Elements**: Three.js & @react-three/fiber
-   **Date Logic**: date-fns
-   **Icons**: Lucide React
-   **Font**: Playfair Display (Display) & JetBrains Mono (Mono)

## 🛠️ Design Choices

-   **Warm Cream & Stone**: Moving away from generic whites, the app uses a curated palette that feels more like high-end physical stationery.
-   **Left-Anchored Hero Layout**: Ensures that critical design elements in motivational images (like month names) are never awkwardly clipped on smaller screens.
-   **Layered Glass Interaction**: Date cells and navigation buttons use multi-layered glass effects that diffractor the seasonal background gradients for a cohesive look.

## 🏁 Getting Started

### Prerequisites

-   Node.js 18+ (Recommended)
-   npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rajesh08114/Interactive-Calendar.git
   cd Interactive-Calendar
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📦 Build for Production

```bash
npm run build
npm run start
```

---

*This project was crafted with a focus on visual excellence and tactile interaction.*
