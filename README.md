# React 19.2.1 ViewTransition Correct Placement Demo

This is a minimal Vite + React 19.2.1 project showing the `CorrectPlacement` example
with the experimental `ViewTransition` API.

## Features

- React 19.2.1 with Vite for fast dev server and HMR.
- Demonstrates the `CorrectPlacement` sample using the View Transition API.
- Uses route-like transitions between list/detail views while keeping DOM placement accurate.
- Minimal styling and code to make the transition behavior easy to follow.
- Simple component showcasing `ViewTransition` from React:

```jsx
// src/CorrectPlacement.jsx
import { ViewTransition } from 'react';

export default function CorrectPlacement() {
  return (
    <ViewTransition default="vt-fade">
      <div>
        <h2>Title inside ViewTransition</h2>
        <p>This wrapper can activate ViewTransition animations.</p>
      </div>
    </ViewTransition>
  );
}
```

Rendered via `ReactDOM.createRoot`:

```jsx
// src/main.jsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import CorrectPlacement from './CorrectPlacement.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CorrectPlacement />
  </React.StrictMode>,
);
```

## Scripts

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## How to Run

- Install dependencies: `npm install`
- Start the dev server: `npm run dev`
- Open the local URL printed in the terminal (e.g., `http://localhost:5173`)
- Optional: Build for production with `npm run build` (outputs to `dist/`)
