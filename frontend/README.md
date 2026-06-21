# Frontend - Interview Preparation Platform

React + TypeScript frontend with Tailwind CSS styling.

## Prerequisites

- Node.js 18+
- npm or yarn

## Installation

```bash
cd frontend
npm install
```

## Running the Application

Development mode:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

Build for production:
```bash
npm run build
```

Preview production build:
```bash
npm run preview
```

## Project Structure

```
frontend/
├── src/
│   ├── App.tsx           # Main app component
│   ├── main.tsx          # Entry point
│   ├── index.css         # Global styles
│   ├── pages/            # Page components
│   ├── components/       # Reusable components
│   ├── store/            # Redux store setup
│   ├── services/         # API services
│   └── utils/            # Helper functions
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## Features

- Dashboard with quick access to interviews
- Interview practice interface
- Performance analytics
- Practice history
- Real-time feedback

## Styling

Uses Tailwind CSS for responsive and modern UI design.

## API Integration

The frontend is configured to proxy API requests to `http://localhost:5000/api` during development.

## License

MIT
