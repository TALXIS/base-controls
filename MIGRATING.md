# Migrating from 1.x to 2.x

`@talxis/base-controls` 2.x is a rewrite. Most imports change, and the big controls (`DatasetControl`, `Grid`,
`TaskGrid`, `Form`) are now built from parts and optional modules instead of one component with many props. Code
written for 1.x will not compile against 2.x until it is migrated.

The migration is meant to be done by a coding agent. The package ships a migration guide for agents that maps every
1.x export to its 2.x replacement and shows how each common pattern is rewritten.

## Migrate with your coding agent

In the project that uses base-controls, on a branch of its own:

```bash
npm install @talxis/base-controls@beta
npx base-controls-agent
```

The beta is published as `@talxis/base-controls`. With the full v2 release the package moves to a new name.

The second command installs the base-controls skill for Claude Code (`.claude/skills/base-controls`) and points every
other agent at it from `AGENTS.md`. Then ask your agent:

> Upgrade this project from @talxis/base-controls 1.x to 2.x. Follow the base-controls skill's upgrade guide,
> `references/migration.md`.

The agent upgrades the packages, rewrites the imports and the code around them, typechecks until the project builds,
and reports what it could not migrate.

## What changes

- **Imports:** everything comes from `@talxis/base-controls`, except data providers and data types
  (`MemoryDataProvider`, `DataTypes`, `IColumn`, …), which come from `@talxis/base-controls/data`. Paths into the
  package (`/components/...`, `/utils/...`, `/dist/...`) no longer resolve.
- **`@talxis/client-libraries`:** do not install it yourself. 2.x ships its own copy; import it through
  `@talxis/base-controls/data`.
- **Controls:** each is composed from `Root` and its parts (`<DatasetControl.Root>`, `<Grid.ClientSide>`, …). Features
  such as editing, filtering or a Gantt's links are modules you add.
- **Unchanged:** React 16.8/17 and `@fluentui/react` up to `8.121.5`.

## After the migration

Check by hand what a typecheck cannot: labels and translations, theme colours, saved views and user queries, and
anything the agent's report flags.

To read the full mapping yourself, see [`agent/references/migration.md`](./agent/references/migration.md). The
[Storybook](https://talxis.github.io/base-controls/) documents the newest stable version. To read the 2.x guides
before 2.x is stable, run Storybook from a 2.x tag (see [Releasing](./RELEASING.md#storybook)).
