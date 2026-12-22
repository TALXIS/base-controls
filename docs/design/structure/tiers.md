# Tiers

The code of the [npm package](npm-package.md) is divided into
[tiers](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#tier). The tier of a piece of code
decides what it may know.

## How it works

Dataverse's contracts stay at the edge ([FCX-1](../hosts/code-component-context-and-client-api.md#fcx-1)). The tiers,
from the top down:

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

## Rules

- <a id="ftr-1"></a>FTR-1 DO NOT import, in a tier, a tier above it or anything that its row in [Tiers](#how-it-works)
  lists under "May not know"
- <a id="ftr-2"></a>FTR-2 DO NOT let a composite fetch what its page should hand it, or a page what its host should hand
  it
- <a id="ftr-3"></a>FTR-3 DO keep the source code of every tier in this repository, and consume none of it as a prebuilt
  archive

## Related

- [Entry points](entry-points.md): the path under which each tier is imported
- [Code component context and Client API](../hosts/code-component-context-and-client-api.md): Dataverse's contracts at
  the edge
- [Lint rules](../extending/lint-rules.md): the checks of this repository's own code
