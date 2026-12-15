# Guardrails

Guardrails are the [lint rules](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#lint-rule) that
check code which uses the frontend. They ship in the frontend's npm package and run in each
[consumer's](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#consumer) build and pull request
checks. An upgrade of the frontend is supported for code that passes them.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), an agent writes
the countdown cell of the grid of tickets ([extension levels](extension-levels.md#example)). The build of its first
draft fails with three findings:

| In the draft | The lint rule | The fix |
|---|---|---|
| `import { GridCell } from '@talxis/frontend/composites/grid/src/cell'` | Imports only from documented entry points | Import the default cell from `@talxis/frontend/composites/grid` |
| `color: '#d13438'` for an overdue ticket | No color outside the tokens | The token for an error color |
| `window.Xrm.Page.data.entity.getId()` | No global `Xrm` | The record id from the props that the grid hands the cell |

## How it works

### The lint rules

Each lint rule holds a rule of another topic in the consumer's code. A suppression or a report matches a lint rule by
its code, never by its message.

| Lint rule | Holds |
|---|---|
| Imports only from documented entry points | The public API of the [npm package](../structure/npm-package.md) |
| No color, size, space or font outside the tokens; no style sheet | One look: [design system](../look/design-system.md) |
| No `window`, no global `Xrm`, no request outside the host services | A UI component runs in every host: [host services](../hosting/host-services.md) |
| No test for a particular host | The same: [hosts](../hosting/hosts.md) |
| No rule on data that the metadata could declare | Every caller sees one behavior: [logic on a screen](../channels/logic-on-a-screen.md) |
| Code above level 2 states why a lower level doesn't serve | Code is the exception: [extension levels](extension-levels.md) |

### Suppressions and the report

A suppression switches a lint rule off for a line or a file. Code under a suppression is outside what the frontend
supports on upgrade.

The report of a workload lists the extension level of each part of its screens, and every suppression. A vendor reads in
it what an upgrade of the frontend puts at risk.

### Guidance for agents

The guidance for agents ships in the npm package beside the lint rules. It leads an agent to the strict mode of a
composite, where the result is a composite definition that the kernel checks. The free mode leads to code that the
workload owns.

## Rules

- <a id="fgr-1"></a>FGR-1 DO enforce each row of [The lint rules](#the-lint-rules) by a lint rule that fails the
  consumer's build
- <a id="fgr-2"></a>FGR-2 DO NOT suppress a lint rule without a reason beside the suppression
- <a id="fgr-3"></a>FGR-3 DO report, for a workload, the extension level of each part of its screens and every
  suppression
- <a id="fgr-4"></a>FGR-4 DO point the guidance for agents, its examples and the tools for agents at the strict mode of
  each composite

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FG01 | Solution checker checks the component instances of an unmanaged solution, the JavaScript of web resources among them, against rules for best practice. Each issue has a severity, a category and, in a web resource, a line | Documentation: [solution checker](https://learn.microsoft.com/power-apps/maker/data-platform/use-powerapps-checker) |
| FG02 | The rules for web resources run in a developer's build too, as the ESLint plugin `@microsoft/eslint-plugin-power-apps`, for JavaScript and TypeScript | Documentation: [run solution checker rules locally](https://learn.microsoft.com/power-apps/maker/data-platform/use-powerapps-checker#run-solution-checker-rules-locally) |

## Acceptance

- An agent that follows the shipped guidance writes code that passes the shipped lint rules

## Related

- [Extension levels](extension-levels.md): the levels the report lists
- [npm package](../structure/npm-package.md): what ships with the lint rules
- [Contributing across repositories](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#checks):
  the kinds of check, and why a check is never weakened to pass a change
