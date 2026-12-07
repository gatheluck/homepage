# Yoshihiro Fukuhara (aka Gatheluck) Homepage

Personal website built with Astro, TailwindCSS, and TypeScript.

## 🚀 Development

```bash
# Use Node.js 22.23.4 or later and install the locked dependencies
npm ci

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📂 Project Structure

```
/
├── public/          # Static assets
├── src/
│   ├── components/  # Astro components
│   ├── content/     # Content collections (publications, talks, etc.)
│   ├── layouts/     # Page layouts
│   ├── pages/       # Route pages
│   ├── styles/      # Global styles
│   └── i18n/        # Internationalization
├── astro.config.mjs # Astro configuration
└── package.json
```

## 🎨 Tech Stack

- **Framework**: [Astro](https://astro.build/) v7
- **Styling**: [TailwindCSS](https://tailwindcss.com/) v4
- **Language**: TypeScript
- **Interactivity**: Solid.js
- **Content**: MDX with Content Collections
- **Type**: [Roboto](https://fonts.google.com/specimen/Roboto) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/)

## 🎯 Design

See [`docs/DESIGN.md`](docs/DESIGN.md) for the visual language: the base
template it started from, the project page it takes its colour and typography
from, the rules that hold across pages, and the known open items.

## 📄 License

MIT
