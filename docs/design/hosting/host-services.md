# Host services

What a host gives a UI control: navigation, dialogs, notifications, sign-in, and the client API as Dataverse defines it.

<!-- F083 -->
They are stable and documented, and the frontend supports them in full at its edge, in the code that the table below
lists.

## Example

## How it works

<!-- F084 -->
| Knowledge | Lives in |
|---|---|
| The lifecycle, manifest and parameters of a control | Control entry points and the control loader |
| The client API | Its implementation over the host services, offered to scripts and to controls written for it |
| The Web API, its annotations, FetchXML as text | The data provider for the reference platform and its transport |
| The metadata shapes and requests of the reference platform | The metadata provider for the reference platform |
| FormXml, view layouts, sitemap and command XML | Readers that turn them into typed objects |

<!-- F226 -->
| Service | Responsibility |
|---|---|
| Transport | The only code that sends a request. The first transport speaks the data API and the metadata API of the reference platform; others can be added, an in-memory one among them |
| Data | Data providers over a transport: records, queries in the data tier's own query model, actions, files. `Xrm.WebApi` and `context.webAPI` are offered from the data provider for the reference platform |
| Metadata | Entities, attributes, forms, views, app modules, sitemaps, commands, control manifests, through one metadata provider interface with a cache that follows changes of metadata |
| Navigation | `Xrm.Navigation` and `context.navigation`: pages, dialogs, panels, lookups, errors. A page input is the route |
| Control loader | Resolves the control of a cell or a view to an implementation, reads its manifest, builds its context and parameters, loads its bundle and resources |
| Script loader | Loads the script libraries a form or a command names and runs their handlers with the form context, isolated from the host |
| Settings | User settings, languages, formatting, organization settings, environment variables |
| Theme | Resolves the theme of the app module into tokens and into `fluentDesignLanguage` |

## Rules

<!-- F058 -->
- DO reach data and metadata through host services. A UI component contains no address, no access token and no HTTP
  request

<!-- F078 -->
- DO let the host provide these as services, through interfaces this repository owns

<!-- F079 -->
- DO NOT let a UI component read a global variable, test for a particular host or branch on which host it runs in

<!-- F080 -->
- DO implement the host services once, in this repository, over data providers, a metadata provider and a transport that
  can be replaced

<!-- F085 -->
- DO depend everywhere else on what this repository owns: the records, attributes and TypeScript types of the data tier,
  a query in the data tier's own query model, typed composite definitions, host services as interfaces

<!-- F086 -->
- DO build the context of the code component contract and the client API from the host services, not the host services
  from the context and the client API

<!-- F087 -->
- DO support the three contracts completely at the edge: a control in the first-party host, a control somebody else
  wrote running in a host built from this repository, a request to a back end of the reference platform

<!-- F214 -->
- DO offer host services through interfaces of this repository, and build the context of the code component contract and
  the client API from them, for controls and scripts written for the first-party host: `context.webAPI`,
  `context.navigation`, `context.utils`, `context.formatting`, `context.userSettings`, `context.resources`,
  `context.mode`, `context.fluentDesignLanguage`, and `Xrm.WebApi`, `Xrm.Navigation`, `Xrm.Utility`, `Xrm.App`,
  the form context

<!-- F215 -->
- DO say what a host does not implement. A call that is not implemented fails with an error that names the call; it
  never returns nothing

<!-- F216 -->
- DO keep additions to the client API in one namespace of their own, documented, and absent from UI components
  meant to run in the first-party host

<!-- F275 -->
- DO run scripts isolated from the host's own global variables

## How Dataverse does it

## Acceptance

<!-- F421 -->
- no UI component reads a global variable or tests for a host

## Related
