# Entry points

An entry point is a path under `@talxis/frontend` from which code imports. The entry points of the
[npm package](npm-package.md) decide what a workload loads, and their exports are the public API.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), two controls of
the [extension levels](../extending/extension-levels.md#example) import from the npm package:

| Control | Imports from | Loads |
|---|---|---|
| The countdown cell | `@talxis/frontend/composites/grid`, `@talxis/frontend/ui` | The grid without its separately licensed features, which only `composites/grid/enterprise` brings. No chart, no map |
| The board of tickets | `@talxis/frontend/pages`, `@talxis/frontend/data` | No grid, no chart, no map |

## How it works

Entry points are named by kind, not by control. The first level is a fixed list:

| Path under `@talxis/frontend` | Holds |
|---|---|
| The root | The React contexts, the theme and labels |
| `ui`, `fields`, `data`, `pages`, `shell`, `host` | The tier of the same name; `host` holds the host services |
| `composites/<name>` | One composite. An engine or separately licensed code is one level below it, such as `composites/grid/enterprise` |
| `data/<provider>` | One data provider |
| `pcf` | The entry points of controls for the code component contract |
| `testing` | The test harness, and the in-memory data provider and metadata provider |

## Rules

- <a id="fep-1"></a>FEP-1 DO add a new control or data provider below the first level of [Entry points](#how-it-works),
  never at it
- <a id="fep-2"></a>FEP-2 DO put a heavy or separately licensed dependency behind its own entry point. A workload that
  doesn't use it then doesn't load it
- <a id="fep-3"></a>FEP-3 DO keep the public API small and typed, with a runnable example for each entry point
- <a id="fep-4"></a>FEP-4 DO check the exports of every entry point against a checked-in list of the public API. What no
  documented entry point exports stays private
- <a id="fep-5"></a>FEP-5 DO remove from the exports what a consolidation replaces, in the change that consolidates.
  During a migration, the older code may stay inside the npm package

## Acceptance

- A new project installs the published npm package and builds against every documented entry point
- A workload that uses only field controls loads no code of grids, charts or maps

## Related

- [npm package](npm-package.md): licenses, package versions and peer dependencies
- [Tiers](tiers.md): what the code behind an entry point may know
- [Performance](performance.md): what a workload loads, in numbers
- [Testing](testing.md): the consumer build, which imports every documented entry point
