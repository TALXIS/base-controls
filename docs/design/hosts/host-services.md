# Host services

Host services are what a [host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host) gives a
[UI component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component): data, metadata,
navigation, the loading of controls and scripts, settings and the theme. The frontend implements them once, behind
interfaces it owns.

The [code component context and the Client API](code-component-context-and-client-api.md) are built from the host
services.

## How it works

| Host service | What it does |
|---|---|
| Transport | Sends every request. The first transport speaks the data API and the metadata API, which Dataverse and the backend both answer |
| Data | Reads and writes records through [data providers](../data/data-providers.md), with queries in the query model of the data tier. `Xrm.WebApi` and `context.webAPI` come from the data provider for the Web API |
| Metadata | Reads entities, attributes, forms, views, app modules, sitemaps, commands and control manifests through the [metadata provider](../data/metadata-provider.md), and follows changes of metadata |
| Navigation | Opens pages, dialogs, panels and lookups, and shows errors, for `Xrm.Navigation` and `context.navigation`. A page input is the route ([pages and navigation](../rendering/pages-and-navigation.md)) |
| Control loader | Finds the control that a cell or a view names, reads its manifest, builds its context and parameters, loads its bundle and resources, and calls its lifecycle methods ([FS06](code-component-context-and-client-api.md#how-dataverse-does-it)) |
| Script loader | Loads the script libraries that a form or a command names, and runs their event handlers with the form context ([FS03](code-component-context-and-client-api.md#how-dataverse-does-it), [FS07](code-component-context-and-client-api.md#how-dataverse-does-it), [FS10](code-component-context-and-client-api.md#how-dataverse-does-it), [FS11](code-component-context-and-client-api.md#how-dataverse-does-it)) |
| Settings | User settings, languages, formatting, organization settings, environment variables, and the value of each setting for the app module ([FS05](code-component-context-and-client-api.md#how-dataverse-does-it), [FS08](code-component-context-and-client-api.md#how-dataverse-does-it), [FS09](code-component-context-and-client-api.md#how-dataverse-does-it)) |
| Theme | Turns the theme of the app module into tokens and into `fluentDesignLanguage` ([tokens and themes](../design-system/tokens-and-themes.md)) |

## Rules

- <a id="fhs-1"></a>FHS-1 DO reach data and metadata only through host services. A UI component holds no address, no
  access token and no HTTP request
- <a id="fhs-2"></a>FHS-2 DO NOT read a global variable, test for a host or branch on the host in code beneath the host
  services. In Unified Interface, that code runs as a control inside a host it doesn't own
- <a id="fhs-3"></a>FHS-3 DO define each host service as an interface of this repository, and implement it once, here
- <a id="fhs-4"></a>FHS-4 DO send every request through the transport, which a host can replace
- <a id="fhs-15"></a>FHS-15 DO send the browser's trace context with every request to TALXIS/backend, in the transport.
  The backend carries it on, so one trace covers the screen, the backend and the plug-in

## Related

- [Hosts](hosts.md): the hosts that run these host services
- [Unified Interface](unified-interface.md): where Unified Interface's own host services run the frontend's controls
- [Data providers](../data/data-providers.md) and [Metadata provider](../data/metadata-provider.md): what the data and
  metadata host services read through
- [Pages and navigation](../rendering/pages-and-navigation.md): the page input that navigation opens
- [Reloading a changed control](reloading-a-changed-control.md): what the control loader does when a bundle changes
- [Tiers](../structure/tiers.md): the tier of host services
