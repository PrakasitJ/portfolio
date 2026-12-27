# Prakasit Jaiharn | Creative Developer Portfolio

![Portfolio Preview](public/og-home.jpg)

A stunning, interactive portfolio website showcasing innovative web experiences with cutting-edge visual effects, animations, and modern UI/UX design. Built with Next.js, React, and powered by advanced animation libraries.

## 🌟 Features

### Visual Effects & Animations
- **Glass Morphism Effects** - Interactive glass-like visual effects
- **Lens Effects** - Dynamic lens distortion animations  
- **Aurora Text** - Animated gradient text with stunning color transitions
- **Scramble Text** - Matrix-style text scrambling animations
- **Stars Background** - Interactive starfield background
- **Fade-in Animations** - Smooth entrance animations
- **Custom Arrow Animations** - Animated navigation arrows
- **Scratch-to-Reveal** - Interactive reveal effects

### Technical Highlights
- ⚡ **Next.js 15.5.2** with React 19 and App Router
- 🎨 **Advanced Animations** using GSAP and Framer Motion
- 🎭 **Custom UI Components** with Tailwind CSS v4
- 📱 **Fully Responsive** design
- 🚀 **Performance Optimized** with Turbopack
- 🔍 **SEO Optimized** with comprehensive metadata
- 🌐 **PWA Ready** with manifest and service worker support
- 🐳 **Docker Support** for easy deployment

## 🛠️ Tech Stack

### Core Technologies
- **Framework**: Next.js 15.5.2
- **UI Library**: React 19.1.0
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4

### Animation & Effects
- **GSAP** - Professional-grade animations
- **Framer Motion** - React animation library
- **Custom Animation Components** - Handcrafted visual effects

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Package Managers**: npm, pnpm, bun support

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/PrakasitJ/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   bun install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   # or
   bun dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Docker Deployment

The project includes Docker support for easy deployment:

```bash
# Build the Docker image
docker build -t portfolio .

# Run the container
docker run -p 3000:3000 portfolio
```

Alternative Bun-based Docker:
```bash
# Build with Bun
docker build -f Dockerfile.bun -t portfolio-bun .

# Run with Bun
docker run -p 3000:3000 portfolio-bun
```

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── image/               # Visual effects pages
│   │   │   ├── glass/           # Glass morphism effects
│   │   │   └── len/             # Lens effects
│   │   ├── components/          # Page-specific components
│   │   ├── layout.tsx           # Root layout with SEO
│   │   ├── page.tsx             # Home page
│   │   └── globals.css          # Global styles
│   ├── components/              # Reusable components
│   │   ├── animate-ui/          # Animation UI components
│   │   ├── custom/              # Custom components
│   │   │   └── text/            # Text animations
│   │   ├── space/               # Shared star field, page travel, planet
│   │   ├── gsap/                # GSAP-powered components
│   │   ├── magicui/             # Magic UI effects
│   │   └── ui/                  # Base UI components
│   ├── hooks/                   # Custom React hooks
│   ├── lib/                     # Utility functions
│   └── types/                   # TypeScript definitions
├── public/                      # Static assets
└── Docker files                 # Container configurations
```

## 🎨 Key Components

### Animation Components
- `AuroraText` - Gradient animated text
- `ScrambleText` - Matrix-style text effects
- `FadeInText` - Smooth entrance animations
- `Space` / `Sky` - One star field behind every page, with flights between pages
- `LiquidGlass` - GSAP liquid animations

### Visual Effects
- `GlassImage` - Glass morphism effects
- `LenImage` - Lens distortion effects
- `Lens` - Advanced lens components
- `ScratchToReveal` - Interactive reveals

### Navigation
- `Waypoint` - Arrow link that points the way to a neighbouring page
- `NavOptions` - Navigation components
- `SmoothCursor` - Custom cursor effects

## 🌐 Live Demo

Visit the live portfolio: [prakasitj.com](https://prakasitj.com)

## 📱 SEO & Performance

- Comprehensive metadata and Open Graph tags
- Structured data for search engines
- Optimized images and assets
- Performance-first architecture
- Progressive Web App capabilities

## 🤝 Connect

- **GitHub**: [@PrakasitJ](https://github.com/PrakasitJ)
- **LinkedIn**: [Prakasit Jaiharn](https://www.linkedin.com/in/prakasit-jaiharn-233948328/)
- **Email**: [big0231@gmail.com](mailto:big0231@gmail.com)

## 📄 License

This project is personal portfolio code. Please respect intellectual property and reach out for collaboration opportunities.

---

**Built with ❤️ by Prakasit Jaiharn** | Showcasing the art of creative web development