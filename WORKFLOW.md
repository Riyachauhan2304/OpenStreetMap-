# Project Workflow & Usage Guide

## How it works

This project is a React Application built with Vite. It uses:
- **Leaflet** for the interactive map.
- **Turf.js** for geometric calculations (area, intersection, cutting).
- **Zustand** for managing the state of drawn shapes.
- **Tailwind CSS** for styling.

## How to Run locally

1.  **Install Constraints**:
    Ensure you have Node.js installed.
    Dependencies are already installed via `npm install`.

2.  **Start Development Server**:
    Run the following command in your terminal:
    ```bash
    npm run dev
    ```

3.  **Open in Browser**:
    Vite will show a local URL (usually `http://localhost:5173`). Click it to view the app.

4.  **Building for Production**:
    To create a production build:
    ```bash
    npm run build
    ```
    To preview the build:
    ```bash
    npm run preview
    ```

## Development Workflow

1.  **State Management**:
    Edit `src/store/useStore.ts` to modify how features are added/updated.

2.  **Map Logic**:
    Edit `src/components/Map/MapController.tsx` for drawing interactions.
    Edit `src/hooks/useGeoOperations.ts` for geometry logic (cutting, overlap).

3.  **Styling**:
    Tailwind classes are used throughout. Global styles are in `src/index.css`.
