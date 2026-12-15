# Frontend design documents

The frontend's design documents describe where the frontend will end up. Coding agents converge on them, and a review of
every pull request checks the change against their rules ([Review](review.md)).

Each topic answers one question under the headings of
[CN-29](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-29). Each rule has an anchor
that a review comment cites, such as [FPR-1](principles.md#fpr-1).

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
| [Using the controls](../index.md) | How to use the published npm package |

## How the parts fit

Metadata becomes a screen in steps:

| Step | Done by |
|---|---|
| 1. Records and metadata come from a back end | [Data providers](data/data-providers.md) |
| 2. Each declaration, such as a form or a view, is read into the composite definition of its composite | [Renderers](rendering/renderers.md) |
| 3. Composites draw UI components with the tokens of the theme | [Composite definitions](rendering/composite-definitions.md), [Design system](look/design-system.md) |
| 4. Pages and the shell put composites on the screen and let a person move between them | [Pages and navigation](rendering/pages-and-navigation.md) |
| 5. The host gives every UI component navigation, data, metadata and settings | [Host services](hosting/host-services.md), [Hosts](hosting/hosts.md) |

## Rendering

| Topic | Covers |
|---|---|
| [Declarations](rendering/declarations.md) | What a declaration is, such as a form or a view described as metadata, and why it comes before code |
| [Renderers](rendering/renderers.md) | How a declaration becomes a screen, the same way in every host |
| [Composite definitions](rendering/composite-definitions.md) | The data that configures a composite, such as a map or a list, and where it is stored |
| [Pages and navigation](rendering/pages-and-navigation.md) | The shell, the pages, and how a person moves between them |
| [User layers](rendering/user-layers.md) | How a person changes, switches and resets their own changes to forms and views |

## Hosting

| Topic | Covers |
|---|---|
| [Hosts](hosting/hosts.md) | Where a UI component runs: Unified Interface, the TALXIS host, a code app, the local host and the test harness |
| [Unified Interface](hosting/unified-interface.md) | How a control of the frontend takes the place of one that Unified Interface draws |
| [Host services](hosting/host-services.md) | What a host gives a UI component: data, metadata, navigation, settings, the theme, and the Client API made from them |

## Extending

| Topic | Covers |
|---|---|
| [Extension levels](extending/extension-levels.md) | The levels of extension, from a declaration to a code app, and which to try first |
| [Guardrails](extending/guardrails.md) | The lint rules that keep code using the frontend within what an upgrade supports |

## Look

| Topic | Covers |
|---|---|
| [Design system](look/design-system.md) | How every screen looks the same: tokens, themes, regions, density and accessibility |

## Data

| Topic | Covers |
|---|---|
| [Data providers](data/data-providers.md) | Where records and metadata come from: Dataverse, the backend, a connector gateway, or in-memory sample records |

## Channels

| Topic | Covers |
|---|---|
| [Logic on a screen](channels/logic-on-a-screen.md) | Form logic that runs while a person edits, and why rules for every caller belong to the back end |
| [Other channels](channels/other-channels.md) | The same workload for an agent, a test or a conversation, without the screen |

## Structure

| Topic | Covers |
|---|---|
| [npm package](structure/npm-package.md) | How the frontend ships: one npm package, its entry points and tiers, and its public API |
| [Testing](structure/testing.md) | How the frontend is tested: unit tests, UI component tests, stories compared by image, and acceptance scenarios |
| [Performance](structure/performance.md) | The budgets a screen meets |
