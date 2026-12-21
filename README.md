# @talxis/base-controls

[![npm](https://img.shields.io/npm/v/@talxis/base-controls)](https://www.npmjs.com/package/@talxis/base-controls)

React controls for business apps that run in any React app and plug straight into Power Apps as
[PCF controls](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview) or as part of a
[code app](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview). Built on Fluent UI v8.

Docs and live examples: **[Storybook](https://talxis.github.io/base-controls)**

## Install

```bash
npm install @talxis/base-controls @fluentui/react@8.121.5
```

Upgrading from 1.x? See [Migrating](./MIGRATING.md).

## Usage

```tsx
import { App, DatasetControl, Grid } from '@talxis/base-controls'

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
npx base-controls-agent
```

Installs the library's agent skill into your project.

## Contributing

- [Releasing](./RELEASING.md)

## License

[LICENSE.md](./LICENSE.md)
