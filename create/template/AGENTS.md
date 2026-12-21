# Project

A Vite + React 17 + TypeScript app built on `@talxis/frontend`, React controls for business apps on Power Apps.

- `npm run dev` serves the app; `npm run build` typechecks and bundles it. Run `npm run build` after every change.
- `src/main.tsx` mounts the app with `ReactDOM.render` inside the library's `App`. Keep React 17 and `ReactDOM.render`, not `createRoot`.
- Keep `@fluentui/react` at `8.121.5`, the library's peer range.
- `@fluentui/react-components` (Fluent v9) is only for the app's navigation, its `NavDrawer`.
- `src/home` is the starter screen with prompt ideas. Replace it with the app the user asks for.
- `npm install` reinstalls the `@talxis/frontend` skill below to match the installed library.
