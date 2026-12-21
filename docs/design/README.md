# Frontend design documents

The frontend's design documents describe where the frontend will end up. The code converges on them, and a review of
every pull request checks the change against their rules ([Review](review.md)).

The documents are written as the kernel's
[Writing documents](https://github.com/TALXIS/metadata/blob/master/docs/platform/writing-documents.md#topic-headings)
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
| [Review](review.md) | How a reviewer checks a frontend pull request against these documents |
| [Platform overview](https://github.com/TALXIS/metadata/blob/master/docs/platform/overview.md) | Every TALXIS repository and what it owns; the glossary, contributing and reviewing pages beside it hold for all of them |
| [Using the controls](../../README.md) | How to use the published npm package |

## How the parts fit

Metadata becomes a screen in steps:

| Step | Done by |
|---|---|
| 1. Records and metadata come from Dataverse, the backend or a metadata snapshot | [Data providers](data/data-providers.md) |
| 2. The kernel parses and resolves each declaration behind the metadata provider, and a renderer maps it into the composite definition of its composite | [Renderers](rendering/renderers.md) |
| 3. Composites draw UI components with the tokens of the theme | [Composite definitions](rendering/composite-definitions.md), [Design system](look/design-system.md) |
| 4. Pages and the shell put composites on the screen and let a person move between them | [Pages and navigation](rendering/pages-and-navigation.md) |
| 5. The host gives every UI component data, metadata, navigation, settings and the theme | [Host services](hosting/host-services.md), [Hosts](hosting/hosts.md) |

## Rendering

| Topic | Covers |
|---|---|
| [Declarations](rendering/declarations.md) | What a declaration is, such as a form in FormXml or a view as a saved query, and why it comes before code |
| [Renderers](rendering/renderers.md) | How each kind of declaration becomes UI components, the same way in every host |
| [Composite definitions](rendering/composite-definitions.md) | The data that configures a composite, such as a list, a map or a task plan, and which carrier holds it |
| [Pages and navigation](rendering/pages-and-navigation.md) | Pages, page inputs and the shell, and how a person moves between pages |
| [User layers](rendering/user-layers.md) | Where a person makes, switches off and removes changes to a screen for themselves, and how user layers apply on Dataverse |

## Hosting

| Topic | Covers |
|---|---|
| [Hosts](hosting/hosts.md) | Where a UI component runs: Unified Interface, the TALXIS host, the local host and code apps, and the test harness |
| [Unified Interface](hosting/unified-interface.md) | What a control of the frontend can replace in Unified Interface, and how |
| [Host services](hosting/host-services.md) | What a host gives a UI component, and the code component context and the Client API made from it |

## Extending

| Topic | Covers |
|---|---|
| [Extension levels](extending/extension-levels.md) | The six levels of extension, from metadata to a code app, and the strict mode and the free mode of a composite |
| [Guardrails](extending/guardrails.md) | The lint rules that ship in the npm package, their suppressions, and the report of a workload's levels of extension |

## Look

| Topic | Covers |
|---|---|
| [Design system](look/design-system.md) | How the frontend draws: Fluent UI, tokens, themes, regions, density, texts and accessibility |

## Data

| Topic | Covers |
|---|---|
| [Data providers](data/data-providers.md) | Where records and metadata come from: Dataverse, the backend, a metadata snapshot, a connector gateway, or sample records for stories and tests. How metadata and the resolution context reach the kernel in the browser |

## Channels

| Topic | Covers |
|---|---|
| [Logic on a screen](channels/logic-on-a-screen.md) | Form logic that runs while a person edits, and which rules belong to the back end |
| [Other channels](channels/other-channels.md) | A screen as data for AI agents and tests, automation names from the metadata, and declarations in a conversation |

## Structure

| Topic | Covers |
|---|---|
| [npm package](structure/npm-package.md) | How the frontend ships: one npm package, its entry points and tiers, its public API and its package versions |
| [Testing](structure/testing.md) | The kinds of test and what each proves, from unit tests to scenarios in every host |
| [Performance](structure/performance.md) | The budgets a screen meets: a change of metadata, the first render of a page, the size of the root entry point |
