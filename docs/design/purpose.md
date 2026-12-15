# Purpose

The frontend is the TypeScript library in this repository that renders a
[workload](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#workload) from its metadata. Its
[UI components](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component) are also what
code builds with where the metadata can't say enough.

A coding agent generates a front end in minutes. Each such front end differs from screen to screen, carries its own data
access and rules, and belongs to whoever generated it. Ten of them are ten products to maintain.

A vendor answerable for a workload needs the opposite: the same build every time, little code, and upgrades that don't
break it. A workload described by metadata gets that. The kernel checks and tests it, and the
[runtime](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#runtime) renders and upgrades it.
Code is for what the metadata can't say, and uses the same UI components under the same
[host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host).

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

In Unified Interface, controls of the frontend replace what Unified Interface draws, one control binding at a time
([Unified Interface](hosting/unified-interface.md)). A test scenario addresses `sd_priority` by that name in either
host.

## What it takes and gives

| Subject | Target |
|---|---|
| Input | The metadata of a workload: app modules, sitemaps, forms, views, commands, control bindings, themes. Each is a [declaration](rendering/declarations.md) in Dataverse's own format, extended only by addition |
| Output | One look and one behavior on every screen of every workload |
| Contract with what exists | The [code component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#code-component) contract, the [Client API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#client-api) and Dataverse's [data API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-api), supported in full at the frontend's edge. Behind the edge, code depends only on interfaces this repository owns |

## Who uses it

People use a workload through the frontend in whichever host it runs: Unified Interface, the TALXIS host or a code app.
Developers and coding agents build with its npm package, at the lowest
[level of extension](extending/extension-levels.md) that meets the need. Prototypes run the same UI components in the
local host, on a local environment with sample data.

A program that calls the API, an agent and a conversation get the same workload from the same metadata, without a screen
([other channels](channels/other-channels.md)).

## Out of scope

The frontend doesn't interpret solutions, reach data except through its host, or own a rule that every caller must obey.
The kernel resolves and checks the metadata, in the browser too, behind the metadata provider
([data providers](data/data-providers.md)). The back end stores records and enforces rules
([logic on a screen](channels/logic-on-a-screen.md)).
[Platform overview](https://github.com/TALXIS/metadata/blob/master/docs/platform/overview.md) names the repository that
owns each concern.

## Related

- [Design index](README.md): every topic of the frontend's design
- [Principles](principles.md): the stances that decide a design question anywhere in the frontend
- [Roadmap](../roadmap.md): the order of work
- [Kernel purpose](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md): what the kernel is for, and
  the support desk of the examples
