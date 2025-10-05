# nvf

A simple "Hello World" project using React, TypeScript, and Vite that draws a circle on a canvas element.

## 🚀 Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting
- **Prettier** - Code formatting

## 📦 Features

- Canvas component that draws a circle using HTML5 Canvas API
- Modern, responsive UI with Tailwind CSS
- TypeScript for type safety
- ESLint and Prettier for code quality
- Hot Module Replacement (HMR) for fast development

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start the development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
# Build for production
npm run build
```

### Preview Production Build

```bash
# Preview the production build locally
npm run preview
```

### Linting

```bash
# Run ESLint
npm run lint
```

## 📁 Project Structure

```
nvf/
├── src/
│   ├── components/
│   │   └── CircleCanvas.tsx    # Canvas component that draws a circle
│   ├── App.tsx                 # Main app component
│   ├── App.css                 # App styles
│   ├── index.css              # Global styles with Tailwind directives
│   └── main.tsx               # App entry point
├── public/                     # Static assets
├── .prettierrc                # Prettier configuration
├── eslint.config.js           # ESLint configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite configuration
```

## 🎨 Canvas Component

The `CircleCanvas` component accepts the following props:

- `width` (number): Canvas width in pixels (default: 400)
- `height` (number): Canvas height in pixels (default: 400)
- `circleRadius` (number): Radius of the circle (default: 80)
- `circleColor` (string): Fill color of the circle (default: "#3b82f6")

Example usage:

```tsx
<CircleCanvas
  width={400}
  height={400}
  circleRadius={100}
  circleColor="#60a5fa"
/>
```

## 📝 License

MIT
