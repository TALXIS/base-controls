# @talxis/frontend

[![npm](https://img.shields.io/npm/v/@talxis/frontend)](https://www.npmjs.com/package/@talxis/frontend)

Business app frontend for Power Apps. Ready-made React components for the screens business apps are made of, so you
spend your time on business logic instead of reinventing the flows every business app has, like querying, editing,
validating and saving records. Use them in
[PCF controls](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview) for model-driven
apps, build a whole [code app](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview) with them, or
add them to any other React app. The package ships with a guide for coding agents, so Claude Code, Copilot, Cursor
or Codex know how to build with it from the first prompt. Built on Fluent UI v8.

Docs and live examples: **[Storybook](https://talxis.github.io/base-controls)**

## Install

```bash
npm install @talxis/frontend @fluentui/react@8.121.5
```

Upgrading from `@talxis/base-controls` 1.x? See [Migrating](./MIGRATING.md).

## Usage

```tsx
import { App, DatasetControl, Grid } from '@talxis/frontend'

<App>
    <DatasetControl.Root onLoad={loadRecords}>
        <DatasetControl.Body>
            <Grid.ClientSide />
        </DatasetControl.Body>
    </DatasetControl.Root>
</App>
```

## Fields

| Control | What it does |
|---|---|
| `TextField` | Text, email, phone and URL |
| `Decimal` | Numbers and currency |
| `DateTime` | Date, or date and time |
| `Duration` | A length of time |
| `Lookup` | Picks records from other tables |
| `OptionSet` | One value from a list |
| `MultiSelectOptionSet` | Several values from a list |
| `TwoOptions` | Yes or no |
| `NestedControlRenderer` | Renders a field control or a custom PCF by name |

## Widgets

| Widget | What it does |
|---|---|
| `DatasetControl` | A list with views, search, paging and commands |
| `Grid` | A data table |
| `TaskGrid` | A tree of tasks |
| `TaskGantt` | A Gantt chart for a `TaskGrid` |
| `Checklist` | A to-do list |
| `Map` | Records as pins on a map |
| `Form` | Edits one record |
| `Ribbon` | A command bar |

## Coding agents

```bash
npx talxis-frontend-agent
```

Installs the library's agent skill into your project.

## Contributing

- [Releasing](./RELEASING.md)

## License

[LICENSE.md](./LICENSE.md)
