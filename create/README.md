# @talxis/create-frontend

Creates a Vite + React + TypeScript app on [`@talxis/frontend`](https://www.npmjs.com/package/@talxis/frontend), React
controls for business apps on Power Apps, ready to become a Power Apps code app and for a coding agent to build on.

```bash
npm create @talxis/frontend my-app
```

or

```bash
npx @talxis/create-frontend my-app
```

## What you get

- React 17, `@fluentui/react` 8.121.5 and `@talxis/frontend`, with the app wrapped in the library's `App`.
- `npm run dev`, `npm run build` (typecheck and bundle) and `npm run preview`.
- The `@talxis/frontend` skill in `.claude/skills/talxis-frontend`, with `AGENTS.md` pointing at it and `CLAUDE.md`
  importing `AGENTS.md`. The app's `postinstall` reinstalls the skill, so it always matches the installed library.
- `.claude/settings.json` makes Claude Code ask you before it reads anything under `node_modules/@talxis/`, so it builds
  from the skill and opens the library's code only as a last resort.

To run it in Power Apps, add `power.config.json` and `@microsoft/power-apps`, as a code app needs.

## Options

| Option | Does |
|---|---|
| `--library <spec>` | The `@talxis/frontend` dependency, such as a version or a `file:` tarball |
| `--no-install` | Writes the files without running `npm install` |
