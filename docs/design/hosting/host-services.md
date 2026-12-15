# Host services

Host services are what a [host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host) gives a
[UI component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component): data, metadata,
navigation, the loading of controls and scripts, settings and the theme. The frontend implements them once, behind
interfaces it owns.

Dataverse's contracts with existing code are stable and documented: the context of a
[code component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#code-component), the
[Client API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#client-api) and the Web API. The
frontend supports them in full at its edge and builds them from the host services. So a control written for Unified
Interface runs in every host.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a code component
written for Unified Interface lists the tickets of an account. In the TALXIS host, each of its calls reaches a host
service:

| The control calls | Answered by |
|---|---|
| `context.webAPI.retrieveMultipleRecords("sd_ticket", "?$select=title,sd_priority")` | Data, through the data provider for the Web API |
| `context.navigation.openForm({ entityName: "sd_ticket", entityId: id })` | Navigation, which opens the main form of tickets |
| `context.userSettings.languageId` | Settings |
| `context.fluentDesignLanguage.tokenTheme` | Theme |

In the test harness, which has no pages, the call to `openForm` fails with an error that names `openForm`
([FHS-8](#fhs-8)).

## How it works

### The host services

| Host service | What it does |
|---|---|
| Transport | Sends every request. The first transport speaks the data API and the metadata API, which Dataverse and the backend both answer |
| Data | Reads and writes records through [data providers](../data/data-providers.md), with queries in the query model of the data tier. `Xrm.WebApi` and `context.webAPI` come from the data provider for the Web API |
| Metadata | Reads entities, attributes, forms, views, app modules, sitemaps, commands and control manifests through the metadata provider, and follows changes of metadata |
| Navigation | Opens pages, dialogs, panels and lookups, and shows errors, for `Xrm.Navigation` and `context.navigation`. A page input is the route ([pages and navigation](../rendering/pages-and-navigation.md)) |
| Control loader | Finds the control that a cell or a view names, reads its manifest, builds its context and parameters, and loads its bundle and resources |
| Script loader | Loads the script libraries that a form or a command names, and runs their event handlers with the form context (FS03) |
| Settings | User settings, languages, formatting, organization settings, environment variables |
| Theme | Turns the theme of the app module into tokens and into `fluentDesignLanguage` ([design system](../look/design-system.md)) |

### The edge

Each of Dataverse's contracts lives in one place at the edge of the frontend:

| Contract | Lives only in |
|---|---|
| The lifecycle, manifest and parameters of a code component | The entry points of controls, and the control loader |
| The Client API and the form context | Their implementation over the host services |
| The Web API, its annotations, and FetchXML as text | The data provider for the Web API, and its transport |
| Dataverse's metadata shapes and requests | The metadata provider |
| FormXml, the layout of a view, sitemap XML and command XML | The kernel, behind the metadata provider ([data providers](../data/data-providers.md)) |

Behind the edge, code uses what this repository owns: the records, attributes and TypeScript types of the data tier,
queries in its query model, typed composite definitions, and host services as interfaces.

## Rules

- <a id="fhs-1"></a>FHS-1 DO reach data and metadata only through host services. A UI component holds no address, no
  access token and no HTTP request
- <a id="fhs-2"></a>FHS-2 DO NOT read a global variable, test for a host or branch on the host in code beneath the host
  services. In Unified Interface, that code runs as a control inside a host it doesn't own
- <a id="fhs-3"></a>FHS-3 DO define each host service as an interface of this repository, and implement it once, here
- <a id="fhs-4"></a>FHS-4 DO send every request through the transport, which a host can replace
- <a id="fhs-5"></a>FHS-5 DO keep each of Dataverse's contracts in the place that [the edge](#the-edge) gives it
- <a id="fhs-6"></a>FHS-6 DO build the code component context and the Client API from the host services, never the
  host services from them. Otherwise every host would have to imitate Unified Interface
- <a id="fhs-7"></a>FHS-7 DO implement the members of the code component context and the Client API that FS01 and FS02
  list, for controls and scripts written for Unified Interface
- <a id="fhs-8"></a>FHS-8 DO make a call that a host doesn't implement fail with an error that names the call. A call
  that returns nothing looks like an empty answer
- <a id="fhs-9"></a>FHS-9 DO put each addition to the Client API in one documented namespace of its own
- <a id="fhs-10"></a>FHS-10 DO NOT use an addition to the Client API in a UI component meant to run in Unified
  Interface, which doesn't have it
- <a id="fhs-11"></a>FHS-11 DO run form scripts and command scripts isolated from the host's own global variables

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FS01 | The context of a code component has `client`, `copilot`, `device`, `events`, `factory`, `formatting`, `mode`, `navigation`, `parameters`, `resources`, `updatedProperties`, `userSettings`, `utils`, `webAPI` and `fluentDesignLanguage`. `webAPI`, `navigation` and `utils` are documented for Unified Interface only, not for canvas apps | Documentation: [context](https://learn.microsoft.com/power-apps/developer/component-framework/reference/context), [API reference](https://learn.microsoft.com/power-apps/developer/component-framework/reference/), [theming](https://learn.microsoft.com/power-apps/developer/component-framework/reference/theming) |
| FS02 | The Client API has the namespaces `Xrm.App`, `Xrm.Copilot`, `Xrm.Device`, `Xrm.Encoding`, `Xrm.Navigation`, `Xrm.Panel`, `Xrm.Utility` and `Xrm.WebApi`. A form script gets the form context from the execution context with `getFormContext()`. `Xrm.Page` is deprecated | Documentation: [Xrm object](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-xrm), [form context](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context) |
| FS03 | A form names its script libraries, which are JavaScript web resources, and its event handlers. Each event handler names an event, such as OnLoad, OnSave or OnChange, a library and a function, and says whether the execution context is the first parameter | Documentation: [configure form event handlers](https://learn.microsoft.com/power-apps/maker/model-driven-apps/configure-event-handlers-legacy), [execution context](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context) |
| FS04 | In the designer of a custom page, a code component's calls to `webAPI` and `navigation` fail with the message "Method not implemented". Once the custom page is published, they work | Documentation: [code components on a custom page](https://learn.microsoft.com/power-apps/maker/model-driven-apps/page-code-components) |

## Acceptance

- A form script of the support desk that reads `sd_priority` from the form context and calls `Xrm.WebApi.retrieveRecord`
  runs the same in the local host as in Unified Interface

## Related

- [Hosts](hosts.md): the hosts that run these host services
- [Unified Interface](unified-interface.md): where Unified Interface's own host services run the frontend's controls
- [Data providers](../data/data-providers.md): what the data and metadata host services read through
- [Pages and navigation](../rendering/pages-and-navigation.md): the page input that navigation opens
- [npm package](../structure/npm-package.md): the tier of host services
