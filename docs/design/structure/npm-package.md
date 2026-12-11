# npm package

How the frontend ships: the npm package, its entry points, and what each entry point may depend on.

## Example

## How it works

<!-- F202 -->
From the top down:

| Tier | Holds |
|---|---|
| Hosts, test harness | The first-party host, the TALXIS host, a code app (hosted or not), the local host; the test harness |
| Host services | Data, metadata, navigation, control and script loading, routing, and the client API built from them |
| Shell | Layout, navigation, switching between app modules, notifications, panels |
| Pages | Form page, view page, dialog, dashboard, control page |
| Composites | Form, dataset control, grids, command bar, map, gantt |
| Fields | One field control for each attribute type |
| UI | Drawing only: takes props and knows nothing else |
| Data | Records, datasets, data providers, FetchXML, formatting, the metadata provider |
| Theme, labels | Tokens and themes; texts and their languages |
| Core | The internals of a control: hooks, services, events, state |

## Rules

<!-- F089 -->
- DO NOT let a TypeScript type of the code component contract or of the client API appear in the signature of a
  composite, a page or the shell

<!-- F126 -->
- DO keep a public API that is small, typed, documented with a runnable example for each entry point and stable across
  minor npm package versions

<!-- F130 -->
- DO ship the guidance for agents in the npm package version it describes, and check it against the code

<!-- F135 -->
- DO ship one npm package, with one npm package version. Its entry points separate what a workload pays for; tiers
  separate what code may know

<!-- F136 -->
- DO put a heavy or separately licensed dependency behind its own entry point

<!-- F137 -->
- DO name entry points by kind, not by control: fields, composites, data, ui, pages, shell, host, pcf, testing. A
  composite has one path under `composites/`, and a new control adds no entry point at the first level

<!-- F138 -->
- DO enforce the tiers by a check in the build: a lower tier never imports a higher one

<!-- F139 -->
- DO NOT split an npm package to express a boundary. A second npm package is justified by a different license, a
  different release cadence or a consumer that must not receive the rest

<!-- F140 -->
- DO delete what a consolidation replaces, in the same change

<!-- F144 -->
- DO let a workload take a new npm package version of the frontend without a change to its metadata

<!-- F145 -->
- DO choose each npm package version by what changes in the public API. A breaking change comes with the rewrite for
  consumers, preferably automated

<!-- F203 -->
A tier imports from the tiers beneath it and never from one above. A check in the build enforces this rule.

<!-- F204 -->
| Tier | May know | May not know |
|---|---|---|
| core, theme, labels | Nothing of the reference platform | Anything above |
| data | Its own records, attributes, TypeScript types and queries. The protocol of the reference platform only inside its data providers and its metadata provider | Any UI component, any host |
| ui | Tokens and its own props | Data, metadata, the context of the code component contract |
| fields | The data tier; the code component contract at the entry point of a control | Forms, grids, pages |
| composites | Fields, data, the declaration they render | Pages, the shell, a host |
| pages | Composites, the page input | The shell, a back end |
| shell | Pages, the sitemap, the app module | A back end |
| host services | Everything beneath, and one transport | A particular deployment |

<!-- F206 -->
- DO NOT let a composite fetch what a page should hand it, or a page what the host should hand it

<!-- F254 -->
- DO keep everything not exported from a documented entry point private, and check that it stays private

<!-- F282 -->
- DO publish one npm package, `@talxis/frontend`. Entry points by kind: the root for the React contexts, theme and
  labels; `fields`, `ui`, `data`, `pages`, `shell`, `host`, `pcf` and `testing`; one path for each composite under
  `composites/<name>`, with an engine or separately licensed code one level below it, such as
  `composites/grid/enterprise`. A data provider has its own path under `data/<provider>`

<!-- F283 -->
- DO make the first level a fixed list. A new control or data provider adds a path below it, never a new path at the
  first level

<!-- F284 -->
- DO take React and the design system as peer dependencies, in the npm package versions the hosts supply

<!-- F285 -->
- DO keep the source code of every tier in this repository. Nothing is consumed as a prebuilt archive

<!-- F286 -->
- DO ship the guidance for agents, the lint rules and the label resources in the npm package

<!-- F287 -->
- DO state the license of each entry point and of what it depends on. A dependency that needs a license or an API key
  takes it from the host

## How Dataverse does it

## Acceptance

<!-- F141 -->
Test: a workload that uses only field controls loads no grid, no chart and no map.

<!-- F148 -->
Test: a workload at level 1 or 2 moves to a new npm package version of the frontend with no work.

<!-- F405 -->
- a new project installs the published npm package and builds against every documented entry point

<!-- F406 -->
- nothing is consumed as a prebuilt archive

<!-- F407 -->
- a change to an exported name fails a check until the list of the public API that the check compares against is updated

<!-- F409 -->
- no consumer carries a patched copy of this repository

<!-- F435 -->
- a breaking change ships with its rewrite for consumers

<!-- F437 -->
- the npm package installs beside a current React without an override, in a hosted code app as well

<!-- F450 -->
| Measure | Budget |
|---|---|
| Grid, chart or map code loaded by a workload that uses none | none |

## Related
