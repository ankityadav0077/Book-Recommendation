## Web UI (React + Tailwind)

This is the frontend for the Book Recommender project.

### Prerequisites

- Python service running (Flask) on `http://127.0.0.1:5000`
- Express gateway running on `http://127.0.0.1:3000`

Tip: from the repo root you can start both with:

```powershell
.\start-all.cmd
```

### Run the React app (dev)

```powershell
cd .\web\
npm install
npm run dev
```

The React dev server proxies `/api/*` to the Express gateway (`http://127.0.0.1:3000`) via `vite.config.js`.

### Routes

- `/` — popular books
- `/book/:title` — details (uses popular list data for now)
- `/recommend` — recommendations (calls Python via Express)

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
