# create-base-controls

Creates a Vite + React + TypeScript app on [`@talxis/base-controls`](https://www.npmjs.com/package/@talxis/base-controls),
ready for a coding agent to build on.

> **Temporary package.** This starter is published under this name only for the BaseControls v2 beta. With the full v2
> release, BaseControls and its starter move to new package names, and this package will be deprecated.

```bash
npm create base-controls@beta my-app
```

or

```bash
npx create-base-controls@beta my-app
```

## What you get

- React 17, `@fluentui/react` 8.121.5 and `@talxis/base-controls`, with the app wrapped in the library's `App`.
- `npm run dev`, `npm run build` (typecheck and bundle) and `npm run preview`.
- The base-controls skill in `.claude/skills/base-controls`, with `AGENTS.md` pointing at it and `CLAUDE.md`
  importing `AGENTS.md`. The app's `postinstall` reinstalls the skill, so it always matches the installed library.
- `.claude/settings.json` makes Claude Code ask you before it reads anything under `node_modules/@talxis/`, so it builds
  from the skill and opens the library's code only as a last resort.

## Options

| Option | Does |
|---|---|
| `--library <spec>` | The `@talxis/base-controls` dependency, such as a version or a `file:` tarball |
| `--no-install` | Writes the files without running `npm install` |
