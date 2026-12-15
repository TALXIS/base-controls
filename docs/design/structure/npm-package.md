# npm package

The frontend ships as one
[npm package](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#npm-package), `@talxis/frontend`.
Its entry points decide what a workload loads, and its
[tiers](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#tier) decide what code may know.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), two controls of
the [extension levels](../extending/extension-levels.md#example) import from the npm package:

| Control | Imports from | Loads |
|---|---|---|
| The countdown cell | `@talxis/frontend/composites/grid`, `@talxis/frontend/ui` | The grid without its separately licensed features, which only `composites/grid/enterprise` brings. No chart, no map |
| The board of tickets | `@talxis/frontend/pages`, `@talxis/frontend/data` | No grid, no chart, no map |

## How it works

### Tiers

Dataverse's contracts stay at the edge ([FHS-5](../hosting/host-services.md#fhs-5)). The tiers, from the top down:

| Tier | Holds | May know | May not know |
|---|---|---|---|
| Hosts, test harness | The entry points for Unified Interface, the TALXIS host, the local host, the mounting of a code app; the test harness | Every tier | |
| Host services | Transport, data, metadata, navigation, control and script loading, settings, theme; the Client API, implemented over them | Every tier beneath, and one transport | A particular deployment |
| Shell | Layout, navigation, switching between app modules, notifications, panels | Pages, the sitemap, the app module | A back end |
| Pages | Form page, view page, dialog, dashboard, control page | Composites, the page input | The shell, a back end |
| Composites | Form, dataset control, grids, command bar, map, gantt | Fields, data, the declaration they render | Pages, the shell, a host |
| Fields | One [field control](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#field-control) for each attribute type | The data tier; the code component contract at the entry point of a control | Forms, grids, pages |
| UI | Drawing only | Tokens and its own props | Data, metadata, the code component contract |
| Data | Records, datasets, queries, data providers, formatting, the metadata provider | Its own records, attributes, TypeScript types and queries. Dataverse's wire shapes only inside its data providers and its metadata provider | Any UI component, any host |
| Theme, labels | Tokens and themes; texts and their languages | Nothing of Dataverse | Every tier above |
| Core | The internals of a control: hooks, services, events, state | Nothing of Dataverse | Every tier above |

### Entry points

Entry points are named by kind, not by control. The first level is a fixed list:

| Path under `@talxis/frontend` | Holds |
|---|---|
| The root | The React contexts, the theme and labels |
| `ui`, `fields`, `data`, `pages`, `shell`, `host` | The tier of the same name; `host` holds the host services |
| `composites/<name>` | One composite. An engine or separately licensed code is one level below it, such as `composites/grid/enterprise` |
| `data/<provider>` | One data provider |
| `pcf` | The entry points of controls for the code component contract |
| `testing` | The test harness, and the in-memory data provider and metadata provider |

Beside the code, the npm package carries the guidance for agents, the lint rules of
[guardrails](../extending/guardrails.md) and the label resources.

### Package versions

[Releasing](../../releasing.md) gives the scheme of package versions, `MAJOR.YYMM.BUILD`.

## Rules

- <a id="fnp-1"></a>FNP-1 DO ship the frontend as one npm package with one package version
- <a id="fnp-2"></a>FNP-2 DO NOT split off a second npm package to express a boundary. Only a different license, a
  different release cadence or a consumer that must not receive the rest justifies one
- <a id="fnp-3"></a>FNP-3 DO add a new control or data provider below the first level of [Entry points](#entry-points),
  never at it
- <a id="fnp-4"></a>FNP-4 DO put a heavy or separately licensed dependency behind its own entry point. A workload that
  doesn't use it then doesn't load it
- <a id="fnp-5"></a>FNP-5 DO state the license of each entry point and of what it depends on
- <a id="fnp-6"></a>FNP-6 DO take a license or an API key that a dependency needs from the host
- <a id="fnp-7"></a>FNP-7 DO NOT import, in a tier, a tier above it or anything that its row in [Tiers](#tiers) lists
  under "May not know"
- <a id="fnp-9"></a>FNP-9 DO NOT let a composite fetch what its page should hand it, or a page what its host should hand
  it
- <a id="fnp-10"></a>FNP-10 DO keep the public API small and typed, with a runnable example for each entry point
- <a id="fnp-11"></a>FNP-11 DO check the exports of every entry point against a checked-in list of the public API. What
  no documented entry point exports stays private
- <a id="fnp-12"></a>FNP-12 DO let a workload take any new npm package version, a major one included, with no change
  to its metadata, and one within its major package version with no change to its code. A breaking change touches
  only the public API, which only code uses
- <a id="fnp-13"></a>FNP-13 DO ship the change for consumers that
  [CN-16](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-16) requires as a script that
  rewrites their code, where it can be one
- <a id="fnp-14"></a>FNP-14 DO remove from the exports what a consolidation replaces, in the change that consolidates.
  During a migration, the older code may stay inside the npm package
- <a id="fnp-15"></a>FNP-15 DO take React and Fluent UI as peer dependencies, in package versions that cover both what a
  manifest declares and what the host loads (FN01)
- <a id="fnp-16"></a>FNP-16 DO keep the source code of every tier in this repository, and consume none of it as a
  prebuilt archive
- <a id="fnp-17"></a>FNP-17 DO ship the guidance for agents in the package version whose code it describes, checked
  against that code

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FN01 | A React code component (`control-type` `virtual`) declares React and Fluent UI as platform libraries in its manifest, and its bundle leaves them out; a standard code component bundles its own. The manifest allows React 16.14.0; model-driven apps load React 17.0.2, canvas apps 16.14.0. It allows Fluent UI 8.29.0, 8.121.1 or 9.4.0 to 9.46.2, and Fluent UI 9.68.0 is loaded. The host may load a higher compatible version. A code component names Fluent UI v8 or v9, never both | Documentation: [platform libraries](https://learn.microsoft.com/power-apps/developer/component-framework/react-controls-platform-libraries#supported-platform-libraries-list) |

## Acceptance

- A new project installs the published npm package and builds against every documented entry point
- The support desk, made only of declarations, takes the next major package version with no change
- A workload that uses only field controls loads no code of grids, charts or maps
- The npm package installs without an override beside the React that Unified Interface loads for code components (FN01)
- The npm package installs without an override beside the latest major release of React, in a Power Apps code app

## Related

- [Releasing](../../releasing.md): package versions, dist-tags and how a release is published
- [Guardrails](../extending/guardrails.md): the lint rules that ship in the npm package
- [Hosts](../hosting/hosts.md): the hosts whose React and Fluent UI the npm package runs beside
- [Performance](performance.md): what a workload loads, in numbers
