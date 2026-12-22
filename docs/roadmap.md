# Roadmap

The roadmap gives the order of the frontend's milestones. Each milestone lists the topics of the
[design](design/README.md) it reaches and the part of each topic it adds. A milestone is done when the Acceptance
scenarios of those parts hold.

The roadmap carries no dates and no status. What the code still lacks is in [Gaps](gaps.md), by milestone; work in
flight is in the issue tracker.

Each milestone starts with a thin slice
([GAP-5](https://github.com/TALXIS/metadata/blob/master/docs/contributing/design-gaps-and-roadmap.md#gap-5)).

Milestones 1 to 4 build on each other. Milestones 5 to 9 are ordered by what they depend on, and can overlap.

## 1. One npm package that installs

A new project installs the published npm package. Every tier comes from source code in this repository, with one
implementation of each composite.

| Topic | Part this milestone adds |
|---|---|
| [npm package](design/structure/npm-package.md) | Licenses |
| [Tiers](design/structure/tiers.md) | All |
| [Entry points](design/structure/entry-points.md) | All |
| [Renderers](design/rendering/renderers.md) | One implementation of each renderer |
| [Testing](design/structure/testing.md) | Unit tests and the consumer build on every pull request |

## 2. Rendering of declarations

A workload made only of declarations renders with no code of its own: forms, views, commands, navigation and the shell.
Needs the kernel in the browser (kernel milestone 4, Offline loop).

| Topic | Part this milestone adds |
|---|---|
| [Renderers](design/rendering/renderers.md) | The rest of the topic |
| [Declarations](design/rendering/declarations.md) | All |
| [Pages and navigation](design/rendering/pages-and-navigation.md) | Navigation from the sitemap, the shell from the app module |
| [Where logic belongs](design/extending/where-logic-belongs.md) | Form events, script libraries and command rules |
| [Unified Interface](design/hosts/unified-interface.md) | All |
| [Metadata provider](design/data/metadata-provider.md) | The kernel in the browser, with the metadata of a Dataverse environment |
| [Hosts](design/hosts/hosts.md) | One scenario in Unified Interface |
| [npm package](design/structure/npm-package.md) | Package versions |
| [Testing](design/structure/testing.md) | Scenarios of TALXIS/testkit |

## 3. Host services and shell

The host services, the shell and the pages move into this repository, free of any one host's addresses, sign-in and
global variables. The local host needs the local process of TALXIS/cli.

| Topic | Part this milestone adds |
|---|---|
| [Host services](design/hosts/host-services.md) | All |
| [Code component context and Client API](design/hosts/code-component-context-and-client-api.md) | All |
| [Reloading a changed control](design/hosts/reloading-a-changed-control.md) | All |
| [Hosts](design/hosts/hosts.md) | The TALXIS host, the local host and the test harness |
| [Power Apps code apps](design/hosts/power-apps-code-apps.md) | All |
| [Pages and navigation](design/rendering/pages-and-navigation.md) | Page inputs, and pages in the main area, a dialog or a side pane |
| [Data providers](design/data/data-providers.md) | The in-memory data provider |
| [Metadata provider](design/data/metadata-provider.md) | The in-memory metadata provider |
| [Testing](design/structure/testing.md) | UI component tests |
| [Performance](design/structure/performance.md) | The baselines of the first render and of the root entry point |

## 4. Any back end

The same workload runs against Dataverse and against the backend, and a running screen follows changes of metadata.
Needs the data API of TALXIS/backend, and the local process of TALXIS/cli for the scenarios in the local host. From the
kernel it needs the change feed (kernel milestone 3, Feedback on edit) and metadata snapshots (kernel milestone 6,
Metadata as a service).

| Topic | Part this milestone adds |
|---|---|
| [Data providers](design/data/data-providers.md) | The rest of the topic |
| [Metadata provider](design/data/metadata-provider.md) | The rest of the topic |
| [Resolution context](design/data/resolution-context.md) | All |
| [Following metadata changes](design/data/following-metadata-changes.md) | All |
| [Hosts](design/hosts/hosts.md) | The scenarios of milestone 2 in the TALXIS host and the local host |
| [Performance](design/structure/performance.md) | The budget of a change of metadata |

## 5. One look

Every UI component draws with tokens, and a theme changes every screen completely.

| Topic | Part this milestone adds |
|---|---|
| [Tokens and themes](design/design-system/tokens-and-themes.md) | All |
| [Accessibility and languages](design/design-system/accessibility-and-languages.md) | All |
| [Testing](design/structure/testing.md) | Stories compared by image |

## 6. Guardrails

Code that uses the frontend is checked by the lint rules it ships, and every composite has a strict mode and a free
mode.

| Topic | Part this milestone adds |
|---|---|
| [Lint rules](design/extending/lint-rules.md) | All |
| [Extension levels](design/extending/extension-levels.md) | All |
| [Guidance for agents](design/extending/guidance-for-agents.md) | All |
| [Where logic belongs](design/extending/where-logic-belongs.md) | The report of logic in scripts and controls |

## 7. Current platform libraries

The npm package installs beside the npm package versions of React and Fluent UI that each host supplies.

| Topic | Part this milestone adds |
|---|---|
| [npm package](design/structure/npm-package.md) | Peer dependencies |
| [Fluent UI generations](design/design-system/fluent-ui-generations.md) | All |

## 8. Other channels

An agent, a test or a conversation gets what a person sees on a screen, as data.

| Topic | Part this milestone adds |
|---|---|
| [Screens for AI agents and tests](design/rendering/screens-for-ai-agents-and-tests.md) | All |

## 9. Declared composites

Composites take their composite definitions as data that the kernel checks, and a person changes a screen for themselves
in a user layer. Follows milestone 6. Needs the kernel's configured component types and user layers (kernel milestones 2
and 8), and the storage for user layers of TALXIS/backend.

| Topic | Part this milestone adds |
|---|---|
| [Composite definitions](design/rendering/composite-definitions.md) | All |
| [Where composite definitions are stored](design/rendering/where-composite-definitions-are-stored.md) | All |
| [User layers](design/rendering/user-layers.md) | All |
