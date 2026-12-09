# Roadmap

This document lists the milestones by which the [direction](direction.md) is reached, in order: what each adds and
its exit criteria. It carries no dates and no status. What each milestone still lacks is in [gaps.md](gaps.md); work
in flight is in the issue tracker.

- DO reach every milestone through a thin slice first: one table with one form and one view, through every layer,
  then wider

Milestones 1 to 4 build on each other. Milestones 5 to 9 are ordered by what they depend on and can overlap.

## 1. One package that installs

Scope:

- one published package under its lasting name, with an entry point for each heavy family
- the source of every layer in this repository, the data layer included
- layers and the public API enforced by checks
- unit and component tests
- one implementation of each composite among the exports

Exit criteria:

- a new project installs the published package and builds against every documented entry point
- nothing is consumed as a prebuilt archive
- a change to an exported name fails a check until it is recorded
- tests run on every pull request
- no consumer carries a patched copy of this repository

## 2. Rendering of declarations

Scope:

- the form composite complete: header, footer, every cell kind, controls chosen by the declaration, events and
  libraries, form selection
- a view rendered from a saved query, as a page and as a subgrid
- the command bar from command definitions
- navigation from a sitemap, and the app

Exit criteria:

- an application made of a table, forms, views, commands, a sitemap and an app renders with no code of its own
- a declaration the client does not support shows as a placeholder that names it
- one acceptance scenario passes in the first-party host and here, for every declaration both render
- in the first-party host, the control of a column, a subgrid, the grid of a view and a form are each replaced by a
  binding, with no code in the application

## 3. Host services and shell

Scope:

- the context of the component contract and the client API implemented over a replaceable transport
- the control loader and the script loader
- shell and pages, taken from the TALXIS host and freed of its addresses, sign-in and globals
- an in-memory provider that evaluates queries over sample records and answers metadata requests

Exit criteria:

- the TALXIS host is built from the shell, the pages and the host services of this repository and has no renderer of
  its own
- a local host is the same code with other addresses
- a prototype tool contains no shell, no page, no Xrm implementation and no query evaluator
- a control runs unchanged in the first-party host, in the TALXIS host and in the test harness
- a hosted custom application mounts the host services of this repository and writes no context of its own
- no component reads a global or tests for a host

## 4. Any back end

Scope:

- the metadata provider over the metadata API of the reference platform
- the transport against [platform-runtime](https://github.com/TALXIS/platform-runtime)
- provider interfaces free of the wire shapes of the reference platform
- following changes of metadata

Exit criteria:

- with no network, a local host renders an application from solution source on disk, served by a local back end
- a changed label, a moved field and an added view appear on the running screen within the budget, with the route,
  the record and unsaved input kept
- the same application runs against the reference platform with no change in the client
- a provider for a source that does not speak the protocol of the reference platform is added, and no composite, page
  or part of the shell changes

## 5. One look

Scope:

- tokens under every component
- the theme as a declared component: brand, logo, navigation layout, density, width
- every component on any surface, light and dark
- rendered stories compared on every change

Exit criteria:

- no component holds a literal value for anything a token covers
- changing the theme of a running application changes every screen completely
- two applications with the same theme cannot be told apart by their shell
- a visual difference from a change shows in its pull request

## 6. Guardrails

Scope:

- the lint rules of [architecture.md](architecture.md#guardrails), shipped in the package
- a strict tier for every composite
- guidance for agents checked against the code
- a report of levels and suppressions for an application

Exit criteria:

- an agent that follows the shipped guidance produces code that passes the shipped rules
- the level of every screen of an application can be listed
- a breaking change ships with its rewrite for consumers

## 7. Current platform libraries

Scope:

- the versions of React and of the design system that each host supplies, the current ones included
- one generation of the design system in a page

Exit criteria:

- the package installs beside a current React without an override, in a hosted custom application as well
- a control built today loads in every host

## 8. Other surfaces

Scope:

- the structure of the current page as data
- stable addresses for fields, commands, tabs and views
- rendering of declarations in a conversation

Exit criteria:

- an agent reads what a user sees on a page and acts on it without parsing the page
- an acceptance scenario addresses fields and commands by their names in the metadata
- a form is filled and a command run in a conversation, with the rules the screen would apply

## 9. Declared composites

Follows milestone 6, and needs declared component types in the kernel.

Scope:

- the schema of the definition of every composite, published with the package
- those schemas registered with the kernel as component types
- the strict tier of each composite rendering a record of its type
- a change for one person as a layer

Exit criteria:

- a task plan, a map and a list with its views are added to an application as solution components, with no code
- a definition that names a column that does not exist fails validation before anything renders
- a composition that uses only data is written out as a definition and renders the same
- an agent asked to rearrange a screen produces a change to a definition, and removing the change restores the screen
- an agent is told what a screen holds and allows from its definition, without a browser

## Budgets

| Measure | Budget |
|---|---|
| A change of metadata, to the running screen | under 1 s |
| Code written for an application made only of declarations | none |
| Grid, chart or map code loaded by an application that uses none | none |

- DO set a number for the first render of a page and for the size of the base entry point when they are first
  measured, and keep both from growing

## Related repositories

| Repository | Relation |
|---|---|
| [TALXIS/platform-metadata](https://github.com/TALXIS/platform-metadata) | Declares what the client renders; validates it; serves it as effective metadata |
| [TALXIS/platform-runtime](https://github.com/TALXIS/platform-runtime) | The back end of a local host: data API, metadata API, change feed |
| [TALXIS/tools-testkit-ui](https://github.com/TALXIS/tools-testkit-ui) | Acceptance scenarios that run against every host |
| [TALXIS/lab](https://github.com/TALXIS/lab) | The end-to-end demonstration. Its checkpoints are where the exit criteria above are shown to hold together with the other repositories |
