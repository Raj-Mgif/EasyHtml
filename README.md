# EasyHtml SaaS Platform

![EasyHtml Builder](https://porfolio-raj.vercel.app/) <!-- Update with actual preview image if available -->

EasyHtml is a powerful, browser-based drag-and-drop website builder designed to bridge the gap between design and development. It provides an intuitive visual interface that feels like drawing on a canvas, while generating clean, production-ready HTML and Tailwind CSS code that developers love.

Built by **Raj Mishra**.

## 🚀 Vision & Goals

The core vision for EasyHtml is simple: **Empower creators to build high-end, dynamic websites without writing a single line of code, without sacrificing the quality of the output.**

**Key Goals:**
1. **Zero-Lock-in:** Unlike other no-code platforms, EasyHtml allows users to instantly export clean, human-readable HTML/Tailwind files that they can host anywhere.
2. **Premium Aesthetics:** Out of the box, EasyHtml components utilize modern design trends like glassmorphism, dynamic opacity scaling, parallax backgrounds, and smooth GSAP animations.
3. **Frictionless Workflow:** Provide specialized editing environments tailored to the user's specific goal (e.g., launching a product vs. building a site from scratch).

## 🏗️ Architecture

EasyHtml is a highly optimized, fully client-side web application. It requires no backend database or server rendering to function, making it lightning-fast and entirely free to host.

### Tech Stack
*   **Core:** Vanilla HTML5, CSS3, and JavaScript (ES6+).
*   **Styling:** [Tailwind CSS](https://tailwindcss.com/) (loaded via CDN for instant utility-class rendering).
*   **Animations:** [GSAP (GreenSock)](https://greensock.com/gsap/) for high-performance scroll triggers and UI animations.
*   **State Management:** Browser `localStorage` is used to persist the user's builder canvas state across page reloads.
*   **Icons:** FontAwesome.

### Specialized Editor Architecture
To provide the best user experience, the builder is decoupled into specialized modes rather than a single monolithic interface:
*   `editor-blank.html`: The fully unrestricted sandbox. Users can drag, drop, and delete any component.
*   `editor-product.html`: A specialized environment optimized for "Product Launch" pages, featuring overlapping UI layers and advanced opacity controls to blend content over high-quality background images.
*   `editor-template.html`: A restricted environment for pre-built, high-converting templates (like "Coming Soon" or "Contact Us"). In this mode, the core layout is locked to maintain design integrity, but content can be fully edited.

## 🔄 Project Flow

The platform guides users through a seamless creation funnel:

1.  **Landing Page (`index.html`)**: A high-converting SaaS landing page showcasing the platform's features, pricing, and capabilities, complete with GSAP scroll animations.
2.  **Welcome Dashboard (`welcome.html`)**: The user's entry point into the builder. Here, they select their starting point: a Blank Canvas, a Product Launch page, or a Pre-built Template.
3.  **The Builder (`editor-*.html`)**: 
    *   **Left Panel:** Component library (Hero, Features, Pricing, Testimonials, FAQ, Contact, Footer).
    *   **Center Canvas:** A fully responsive, live-updating visual representation of the website. Users can click any text element to edit it inline.
    *   **Right Panel:** The Properties panel, which dynamically updates based on the selected component. Users can adjust alignments, max-widths, background images, and dynamic card opacities (glassmorphism control).
4.  **Export & Run**: With a single click, the entire canvas state is compiled into a single `index.html` file containing the optimized HTML structure, Tailwind CDN links, and custom assets, automatically downloaded to the user's machine.

## 📞 Connect with the Creator

EasyHtml was designed and developed by **Raj Mishra**.

*   **Portfolio:** [Visit Portfolio](https://porfolio-raj.vercel.app/)
*   **LinkedIn:** [Connect on LinkedIn](https://www.linkedin.com/in/raj-mishra-51a3732a0)
*   **GitHub:** [Follow on GitHub](https://github.com/Raj-Mgif)
*   **Twitter/X:** [@RajMishra__Z](https://x.com/RajMishra__Z)
*   **Email:** mishra.raj.edu@gmail.com
