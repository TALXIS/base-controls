# Frontend design documents

The frontend's design documents describe where the frontend will end up. The code converges on them, and a review of
every pull request checks the change against their rules ([Review questions](review-questions.md)).

The documents are written as the kernel's
[Writing documents](https://github.com/TALXIS/metadata/blob/master/docs/contributing/README.md#writing-documents)
says: each topic answers one question under its topic headings. Each rule has an anchor that a review comment cites,
such as [FPR-1](principles.md#fpr-1).

The documents describe the target, never the code as it is. What the code still lacks is in [Gaps](../gaps.md), and the
order of work is in [Roadmap](../roadmap.md). Read the topics of the code you change before work on an issue or a pull
request. The design documents take precedence over an issue, a pull request description or any other document. An error
in them is corrected in a pull request of its own.

## Start here

| Page | Covers |
|---|---|
| [Purpose](purpose.md) | What the frontend is for, who uses it, and what it leaves to other repositories |
| [Principles](principles.md) | The stances that decide a design question anywhere in the frontend |
| [Review questions](review-questions.md) | How a reviewer checks a frontend pull request against these documents |
| [TALXIS repositories](https://github.com/TALXIS/metadata/blob/master/docs/platform/repositories.md) | Every TALXIS repository and what it owns; the glossary beside it and the contributing pages hold for all of them |
| [Using the controls](../../README.md) | How to use the published npm package |

## How the parts fit

Metadata becomes a screen in steps:

| Step | Done by |
|---|---|
| 1. Records and metadata come from Dataverse, the backend or a metadata snapshot | [Data providers](data/data-providers.md), [Metadata provider](data/metadata-provider.md) |
| 2. The kernel parses and resolves each declaration behind the metadata provider, and a renderer maps it into the composite definition of its composite | [Renderers](rendering/renderers.md) |
| 3. Composites draw UI components with the tokens of the theme | [Composite definitions](rendering/composite-definitions.md), [Tokens and themes](design-system/tokens-and-themes.md) |
| 4. Pages and the shell put composites on the screen and let a person move between them | [Pages and navigation](rendering/pages-and-navigation.md) |
| 5. The host gives every UI component data, metadata, navigation, settings and the theme | [Host services](hosts/host-services.md), [Hosts](hosts/hosts.md) |

## Rendering

How metadata becomes a screen.

| Page | Holds |
|---|---|
| [Declarations](rendering/declarations.md) | What a declaration is, such as a form in FormXml, and why it comes before code |
| [Renderers](rendering/renderers.md) | How each kind of declaration becomes UI components, the same way in every host |
| [Composite definitions](rendering/composite-definitions.md) | The data that configures a composite, such as a list, a map or a task plan |
| [Where composite definitions are stored](rendering/where-composite-definitions-are-stored.md) | Where a composite definition is kept, by who changes it |
| [Pages and navigation](rendering/pages-and-navigation.md) | Pages, page inputs and the shell, and how a person moves between pages |
| [User layers](rendering/user-layers.md) | Where a person makes, switches off and removes changes to a screen for themselves |
| [Screens for AI agents and tests](rendering/screens-for-ai-agents-and-tests.md) | A screen as data, automation names from the metadata, and declarations in a conversation |

## Hosting

Where a UI component runs, and what it gets there.

| Page | Holds |
|---|---|
| [Hosts](hosts/hosts.md) | Unified Interface, the TALXIS host, the local host, code apps and the test harness |
| [Unified Interface](hosts/unified-interface.md) | What a control of the frontend can replace in Unified Interface, and how |
| [Power Apps code apps](hosts/power-apps-code-apps.md) | The frontend in a code app that Power Apps hosts |
| [Host services](hosts/host-services.md) | What every host gives a UI component |
| [Code component context and Client API](hosts/code-component-context-and-client-api.md) | Dataverse's own contracts for controls and scripts, built from the host services |
| [Reloading a changed control](hosts/reloading-a-changed-control.md) | How a rebuilt control replaces the old one on a running screen |

## Data

Where records and metadata come from.

| Page | Holds |
|---|---|
| [Data providers](data/data-providers.md) | Records from Dataverse, the backend, a connector gateway or samples |
| [Metadata provider](data/metadata-provider.md) | Metadata, resolved by the kernel in the browser |
| [Resolution context](data/resolution-context.md) | For whom the metadata is resolved: app module, user, teams and security roles |
| [Following metadata changes](data/following-metadata-changes.md) | How a running screen shows a change of metadata without a reload |

## Extending

How a workload adds to what the frontend draws.

| Page | Holds |
|---|---|
| [Extension levels](extending/extension-levels.md) | The six levels, from metadata to a code app, and the strict and the free mode of a composite |
| [Where logic belongs](extending/where-logic-belongs.md) | Which logic runs on a screen, and which belongs to the back end |
| [Lint rules](extending/lint-rules.md) | What is checked in code that uses the frontend, and how an exception is reported |
| [Guidance for agents](extending/guidance-for-agents.md) | The instructions for coding agents that ship in the npm package |

## Design system

How the frontend looks.

| Page | Holds |
|---|---|
| [Tokens and themes](design-system/tokens-and-themes.md) | Colors, sizes and density, and what a customer may change |
| [Fluent UI generations](design-system/fluent-ui-generations.md) | Which generation of Fluent UI a control uses |
| [Accessibility and languages](design-system/accessibility-and-languages.md) | Keyboard, contrast, screen readers, regions and texts |

## Structure

How the code is organized and shipped.

| Page | Holds |
|---|---|
| [npm package](structure/npm-package.md) | One npm package: its licenses, peer dependencies and package versions |
| [Tiers](structure/tiers.md) | What each part of the code may know |
| [Entry points](structure/entry-points.md) | The paths a workload imports from, and the public API |
| [Testing](structure/testing.md) | The kinds of test and what each proves |
| [Performance](structure/performance.md) | The budgets a screen meets |
