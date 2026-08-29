# Kanban Board

A modern, responsive Kanban board application built with Next.js, TypeScript, and Tailwind CSS.

## Features

- Single board with 5 renameable columns
- Drag and drop card management
- Add and delete cards
- Professional UI with custom color scheme
- Fully responsive design for all devices
- No persistence (client-side only)
- No user management (MVP)

## Tech Stack

- Next.js 15+
- TypeScript
- Tailwind CSS
- React 18
- @hello-pangea/dnd (drag and drop)
- Lucide React (icons)

## Color Scheme

- Accent Yellow: `#ecad0a` (highlights)
- Blue Primary: `#209dd7` (links, interactive elements)
- Purple Secondary: `#753991` (submit buttons, important actions)
- Dark Navy: `#032147` (main headings)
- Gray Text: `#888888` (supporting text, labels)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Building for Production

```bash
npm run build
npm start
```

## Testing

### Unit Tests
```bash
npm test
```

### E2E Tests
```bash
npm run test:e2e
```

## Deployment to Vercel

### Automatic Deployment

1. Push your code to GitHub
2. Import the project in Vercel
3. Vercel will automatically detect Next.js and deploy

### Manual Deployment

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

The `vercel.json` configuration file is already included for optimal deployment settings.

## Responsive Design

The application is fully responsive with the following breakpoints:

- Mobile: 1 column
- Tablet: 2 columns  
- Desktop: 3 columns
- Large Desktop: 4 columns
- Extra Large: 5 columns

## Project Structure

```
frontend/
├── components/        # React components
├── context/          # React Context for state management
├── e2e/              # Playwright E2E tests
├── __tests__/        # Jest unit tests
├── pages/            # Next.js pages
├── styles/           # Global styles
├── types.ts          # TypeScript type definitions
├── data.ts           # Dummy data
└── vercel.json       # Vercel configuration
```