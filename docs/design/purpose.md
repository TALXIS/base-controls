# Purpose

The frontend is the TypeScript library in this repository that renders a
[workload](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#workload) from its metadata. The
kernel checks the metadata, and the frontend renders it in every
[host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host), with no code of the workload's
own. Where the metadata can't say enough, code builds with the same
[UI components](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component) under the same
host.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), the app module
"Support desk" opens with no code of the team's own:

| Part of the screen | Rendered from |
|---|---|
| Navigation | The sitemap of the app module |
| The main form of tickets | Its FormXml. `sd_priority` gets the frontend's field control for option set attributes |
| The view "Active tickets" | Its saved query |
| The command bar | The commands declared in the metadata |
| Colors and logo | The theme |

In Unified Interface, controls of the frontend replace parts of the same screen
([Unified Interface](hosts/unified-interface.md)). A test scenario addresses `sd_priority` by that name in either host.

## What it takes and gives

| Subject | Target |
|---|---|
| Input | The metadata of a workload: app modules, sitemaps, forms, views, commands, control bindings, themes. Each is a [declaration](rendering/declarations.md) in Dataverse's own format, extended only by addition |
| Output | One look and one behavior on every screen of every workload |
| Contract with what exists | The [code component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#code-component) contract, the [Client API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#client-api) and Dataverse's [data API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-api), supported in full at the frontend's edge. Behind the edge, code depends only on interfaces this repository owns |

## Who uses it

People use a workload through the frontend in whichever host it runs: Unified Interface, the TALXIS host or a code app.
Developers and [coding agents](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#coding-agent)
build with its npm package, at the lowest [level of extension](extending/extension-levels.md) that meets the need.
Prototypes run the same UI components in the local host, on a local environment with sample data.

A program that calls the API, an
[AI agent](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ai-agent) and a conversation get the
same workload from the same metadata, without a screen
([screens for AI agents and tests](rendering/screens-for-ai-agents-and-tests.md)).

## Out of scope

The frontend doesn't interpret solutions, reach data except through its host, or own a rule that every caller must obey.
The kernel resolves and checks the metadata, in the browser too, behind the
[metadata provider](data/metadata-provider.md). The back end stores records and enforces rules
([where logic belongs](extending/where-logic-belongs.md)). The page
[TALXIS repositories](https://github.com/TALXIS/metadata/blob/master/docs/platform/repositories.md) names the repository
that owns each concern.

## Related

- [Design index](README.md): every topic of the frontend's design
- [Principles](principles.md): the stances that decide a design question anywhere in the frontend
- [Roadmap](../roadmap.md): the order of work
- [Kernel purpose](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md): what the kernel is for, and
  the support desk of the examples
