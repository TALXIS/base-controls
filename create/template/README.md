# Power Apps app

A Vite + React app on [`@talxis/frontend`](https://www.npmjs.com/package/@talxis/frontend), React controls for business apps on Power Apps.

```bash
npm run dev      # serve the app
npm run build    # typecheck and bundle
npm run preview  # serve the bundle
```

Every `npm install` installs the `@talxis/frontend` skill for coding agents into `.claude/skills/talxis-frontend` and
points `AGENTS.md` at it, matching the installed library. Open Claude Code or another coding agent here and ask it to
build the app.
