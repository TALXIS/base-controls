# Migrating from `@talxis/base-controls`

`@talxis/base-controls` is now `@talxis/frontend`, from version 2.x on. 2.x is a rewrite. Most imports change, and the
big controls (`DatasetControl`, `Grid`, `TaskGrid`, `Form`) are now built from parts and optional modules instead of one
component with many props. Code written for 1.x will not compile against 2.x until it is migrated.

The migration is meant to be done by a coding agent. The package ships a migration guide for agents that maps every
1.x export to its 2.x replacement and shows how each common pattern is rewritten.

## Migrate with your coding agent

In the project that uses `@talxis/base-controls` 1.x, on a branch of its own:

```bash
npm install @talxis/frontend
npx talxis-frontend-agent
```

The second command installs the `@talxis/frontend` skill for Claude Code (`.claude/skills/talxis-frontend`) and points every
other agent at it from `AGENTS.md`. Then ask your agent:

> Upgrade this project from @talxis/base-controls 1.x to @talxis/frontend. Follow the @talxis/frontend skill's upgrade guide,
> `references/talxis-frontend-upgrade.md`.

The agent upgrades the packages, rewrites the imports and the code around them, typechecks until the project builds,
and reports what it could not migrate.

## What changes

- **Imports:** everything comes from `@talxis/frontend`, except data providers and data types
  (`MemoryDataProvider`, `DataTypes`, `IColumn`, …), which come from `@talxis/frontend/data`. Paths into the
  package (`/components/...`, `/utils/...`, `/dist/...`) no longer resolve.
- **`@talxis/client-libraries`:** do not install it yourself. 2.x ships its own copy; import it through
  `@talxis/frontend/data`.
- **Controls:** each is composed from `Root` and its parts (`<DatasetControl.Root>`, `<Grid.ClientSide>`, …). Features
  such as editing, filtering or a Gantt's links are modules you add.
- **Unchanged:** React 16.8/17 and `@fluentui/react` up to `8.121.5`.

## Coming from `@talxis/base-controls` 2.x

Only the names change. Replace the `@talxis/base-controls` dependency with `@talxis/frontend` at the same version or
later, rewrite `@talxis/base-controls` and `@talxis/base-controls/data` imports to `@talxis/frontend` and
`@talxis/frontend/data`, and run `npx talxis-frontend-agent`. It replaces the old `AGENTS.md` section; delete
`.claude/skills/base-controls` yourself.

## After the migration

Check by hand what a typecheck cannot: labels and translations, theme colours, saved views and user queries, and
anything the agent's report flags.

To read the full mapping yourself, see [`agent/references/talxis-frontend-upgrade.md`](./agent/references/talxis-frontend-upgrade.md). The
[Storybook](https://talxis.github.io/frontend/) documents the newest stable version. To read the 2.x guides
before 2.x is stable, run Storybook from a 2.x tag (see [Releasing](./RELEASING.md#storybook)).
