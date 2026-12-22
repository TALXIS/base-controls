# Lint rules

The frontend's [lint rules](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#lint-rule) check
code which uses the frontend. They ship in the frontend's npm package and run in each
[consumer's](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#consumer) build and pull request
checks. An upgrade of the frontend is supported for code that passes them.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a coding agent
writes the countdown cell of the grid of tickets ([extension levels](extension-levels.md#example)). The build of its
first draft fails with three findings:

| In the draft | The lint rule | The fix |
|---|---|---|
| `import { GridCell } from '@talxis/frontend/composites/grid/src/cell'` | Imports only from documented entry points | Import the default cell from `@talxis/frontend/composites/grid` |
| `color: '#d13438'` for an overdue ticket | No color outside the tokens | The token for an error color |
| `window.Xrm.Page.data.entity.getId()` | No global `Xrm` | The record id from the props that the grid hands the cell |

## How it works

### The lint rules

Each lint rule enforces a rule of another topic in the consumer's code. Its code has the prefix `TXF`
([DCO-1](https://github.com/TALXIS/metadata/blob/master/docs/contributing/diagnostic-codes.md#dco-1)). A suppression or
a report matches a lint rule by its code, never by its message.

| Lint rule | Enforces |
|---|---|
| Imports only from documented entry points | The public API of the npm package ([entry points](../structure/entry-points.md)) |
| No color, size, space or font outside the tokens; no style sheet | One look: [tokens and themes](../design-system/tokens-and-themes.md) |
| No `window`, no global `Xrm`, no request outside the host services | A UI component runs in every host: [host services](../hosts/host-services.md) |
| No test for a particular host | The same: [hosts](../hosts/hosts.md) |
| No rule on data that the metadata could declare | Every caller sees one behavior: [where logic belongs](where-logic-belongs.md) |
| Code above level 2 states why a lower level doesn't serve | Code is the exception: [extension levels](extension-levels.md) |

### Suppressions and the report

A suppression switches a lint rule off for a line or a file in a consumer's repository. Code under a suppression is
outside what the frontend supports on upgrade. In this repository, a suppression weakens a check
([CHK-1](https://github.com/TALXIS/metadata/blob/master/docs/contributing/checks-in-the-build.md#chk-1)).

The report of a workload lists the extension level of each part of its screens, and every suppression. A vendor reads in
it what an upgrade of the frontend puts at risk.

### This repository's own code

Checks of this repository hold its own code to its tiers ([FTR-1](../structure/tiers.md#ftr-1)) and its names to the
glossary ([TRM-4](https://github.com/TALXIS/metadata/blob/master/docs/contributing/using-glossary-terms.md#trm-4)). The
lint rules above check consumers' code.

## Rules

- <a id="fgr-1"></a>FGR-1 DO enforce each row of [The lint rules](#the-lint-rules) by a lint rule that fails the
  consumer's build
- <a id="fgr-2"></a>FGR-2 DO NOT suppress a lint rule without a reason beside the suppression
- <a id="fgr-3"></a>FGR-3 DO report, for a workload, the extension level of each part of its screens and every
  suppression

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FG01 | Solution checker checks the component instances of an unmanaged solution, the JavaScript of web resources among them, against rules for best practice. Each issue has a severity, a category and, in a web resource, a line | Documentation: [solution checker](https://learn.microsoft.com/power-apps/maker/data-platform/use-powerapps-checker) |
| FG02 | The rules for web resources run in a developer's build too, as the ESLint plugin `@microsoft/eslint-plugin-power-apps`, for JavaScript and TypeScript | Documentation: [run solution checker rules locally](https://learn.microsoft.com/power-apps/maker/data-platform/use-powerapps-checker#run-solution-checker-rules-locally) |
| FG03 | In a managed environment, an administrator can enforce solution checker on import, in warn or block mode. In block mode, a solution with critical violations doesn't import | Documentation: [solution checker enforcement](https://learn.microsoft.com/power-platform/admin/managed-environment-solution-checker), [blocked import](https://learn.microsoft.com/troubleshoot/power-platform/dataverse/working-with-solutions/solution-checker-enforcement-import-issues) |

## Related

- [Extension levels](extension-levels.md): the levels the report lists
- [Guidance for agents](guidance-for-agents.md): the instructions that lead a coding agent to code that passes
- [npm package](../structure/npm-package.md): what ships with the lint rules
- [Checks in the build](https://github.com/TALXIS/metadata/blob/master/docs/contributing/checks-in-the-build.md): the
  kinds of check, and why a check is never weakened to pass a change
