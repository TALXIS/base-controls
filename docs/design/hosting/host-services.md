# Host services

Host services are what a [host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host) gives a
[UI component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component): data, metadata,
navigation, the loading of controls and scripts, settings and the theme. The frontend implements them once, behind
interfaces it owns.

Dataverse's contracts with existing code are documented: the context of a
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
| `context.webAPI.retrieveMultipleRecords("sd_ticket", "?$select=sd_priority,sd_duedate")` | Data, through the data provider for the Web API |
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
| Control loader | Finds the control that a cell or a view names, reads its manifest, builds its context and parameters, loads its bundle and resources, and calls its lifecycle methods (FS06) |
| Script loader | Loads the script libraries that a form or a command names, and runs their event handlers with the form context (FS03, FS07, FS10, FS11) |
| Settings | User settings, languages, formatting, organization settings, environment variables, and the value of each setting for the app module (FS05, FS08, FS09) |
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

Behind the edge, code uses what this repository owns: the data tier's records, TypeScript types and query model, typed
composite definitions and host service interfaces.

### A changed control

A host that follows saved changes gets a rebuilt bundle as a change of the code component's component instance, served
with the metadata version
([kernel: compiled content](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/metadata-versions.md#compiled-content)).
The control loader registers the
[update handler](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#update-handler) for
code components, which re-creates each instance of the changed control. The browser's developer tools show the control's
sources through the source map kept with its bundle
([kernel: CL-17](https://github.com/TALXIS/metadata/blob/master/docs/design/serving/command-line-and-build.md#cl-17)).

## Rules

- <a id="fhs-1"></a>FHS-1 DO reach data and metadata only through host services. A UI component holds no address, no
  access token and no HTTP request
- <a id="fhs-2"></a>FHS-2 DO NOT read a global variable, test for a host or branch on the host in code beneath the host
  services. In Unified Interface, that code runs as a control inside a host it doesn't own
- <a id="fhs-3"></a>FHS-3 DO define each host service as an interface of this repository, and implement it once, here
- <a id="fhs-4"></a>FHS-4 DO send every request through the transport, which a host can replace
- <a id="fhs-5"></a>FHS-5 DO keep each of Dataverse's contracts in the place that [the edge](#the-edge) gives it
- <a id="fhs-6"></a>FHS-6 DO build the code component context and the Client API from the host services, never the host
  services from them. Otherwise every host would have to imitate Unified Interface
- <a id="fhs-7"></a>FHS-7 DO implement every member of the code component context and the Client API that FS01 and FS02
  list. Each behaves as FS03 and FS05 to FS11 describe
- <a id="fhs-8"></a>FHS-8 DO make a call that a host doesn't implement fail with an error that names the call. A call
  that returns nothing looks like an empty answer
- <a id="fhs-9"></a>FHS-9 DO put each addition to the Client API in one documented namespace of its own
- <a id="fhs-10"></a>FHS-10 DO NOT use an addition to the Client API in a UI component meant to run in Unified
  Interface, which doesn't have it
- <a id="fhs-11"></a>FHS-11 DO run form scripts and command scripts isolated from the host's own global variables
- <a id="fhs-12"></a>FHS-12 DO re-create each instance of a control whose bundle changed, from the control loader's
  update handler, and keep the route and the open record. A reload of the page would lose them
- <a id="fhs-13"></a>FHS-13 DO load a control's bundle from the metadata version the screen renders, keyed by its
  content hash, never by the `version` in its manifest. A local build changes the bundle without raising that `version`
  ([FUI-10](unified-interface.md#fui-10))
- <a id="fhs-14"></a>FHS-14 DO let the browser's developer tools reach the source map of each bundle and script library
  that the local host loads. Debugging then shows the TypeScript, not the bundle

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FS01 | The context of a code component has `client`, `copilot`, `device`, `events`, `factory`, `formatting`, `mode`, `navigation`, `parameters`, `resources`, `updatedProperties`, `userSettings`, `utils`, `webAPI` and `fluentDesignLanguage`, which the theming reference documents. Learn's pages for `webAPI`, `navigation` and `utils` name app modules as their host (`webAPI` portals too), while the API index lists `navigation` for canvas apps as well. The theming guide also uses `context.appSettings`, which the context reference doesn't list | Documentation: [context](https://learn.microsoft.com/power-apps/developer/component-framework/reference/context), [API reference](https://learn.microsoft.com/power-apps/developer/component-framework/reference/), [theming](https://learn.microsoft.com/power-apps/developer/component-framework/reference/theming) |
| FS02 | The Client API has the namespaces `Xrm.App`, `Xrm.Copilot`, `Xrm.Device`, `Xrm.Encoding`, `Xrm.Navigation`, `Xrm.Panel`, `Xrm.Utility` and `Xrm.WebApi`. A form script gets the form context from the execution context with `getFormContext()`. `Xrm.Page` is deprecated | Documentation: [Xrm object](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-xrm), [form context](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context) |
| FS03 | A form names its script libraries, which are JavaScript web resources, and its event handlers. Each event handler names an event, such as OnLoad, OnSave or OnChange, a library and a function, and says whether the execution context is the first parameter | Documentation: [configure form event handlers](https://learn.microsoft.com/power-apps/maker/model-driven-apps/configure-event-handlers-legacy), [execution context](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context) |
| FS04 | In the designer of a custom page, a code component's calls to `webAPI` and `navigation` fail with the message "Method not implemented". Once the custom page is published, they work | Documentation: [code components on a custom page](https://learn.microsoft.com/power-apps/maker/model-driven-apps/page-code-components) |
| FS05 | A setting has a default value. An environment value and a value for one app module may override it, as the setting allows. `getCurrentAppSetting` returns the value for the current app module, else the environment value, else the default; a setting that allows no override returns its default | Documentation: [settings](https://learn.microsoft.com/power-apps/maker/data-platform/create-edit-configure-settings), [getCurrentAppSetting](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/get-update-setting-value-using-code) |
| FS06 | A code component implements `init`, `updateView` and `destroy`, and optionally `getOutputs`. The host calls `updateView` whenever a value of the property bag changes: an attribute value, a dataset, the size of the container once `trackContainerResize(true)` asked for it, or the control's label and visibility. The code component calls `notifyOutputChanged`, and the host then calls `getOutputs` | Documentation: [code components](https://learn.microsoft.com/power-apps/developer/component-framework/custom-controls-overview#component-implementation), [StandardControl](https://learn.microsoft.com/power-apps/developer/component-framework/reference/control), [trackContainerResize](https://learn.microsoft.com/power-apps/developer/component-framework/reference/mode/trackcontainerresize) |
| FS07 | The Client API raises events on the form (`OnLoad`, `Loaded`, `OnSave`), on its data (`OnLoad`), on attributes (`OnChange`), on tabs (`TabStateChange`), on lookups (`PreSearch`, `OnLookupTagClick`), on grids and subgrids, on IFRAMEs, on code components (`OnOutputChange`) and on business process flows. An `OnSave` handler can cancel the save through its event arguments. Handlers of `OnLoad` and `OnSave` may return a promise, which the form waits for up to a timeout once a setting of the app module turns this on | Documentation: [events](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events), [OnSave](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave), [asynchronous handlers](https://learn.microsoft.com/power-apps/maker/model-driven-apps/design-performant-forms#async-support-in-form-onload-and-form-onsave-events) |
| FS08 | A setting holds a number, a string or a yes/no value, which can't change once the setting exists, and has a release level, generally available or preview. A value for an app module takes effect once the app module is published again | Documentation: [settings](https://learn.microsoft.com/power-apps/maker/data-platform/create-edit-configure-settings#setting-definition) |
| FS09 | Whether an inactive `settingdefinition` record changes what its setting returns. Two recordings saw no change, also after the app module was published and after 10 minutes: the setting still returned its values for the app module and the environment, and took new ones. An older observation says it returns its default value over every value for an app module | Open. Observed for the recordings: recordings of 9.2.26112, 2026-12 |
| FS10 | The form's `OnLoad` occurs when the form loads and again once a new record is first saved. The data's `OnLoad` occurs when the form loads, on `formContext.data.refresh` and after a save that changed data. Saving an existing record raises no form `OnLoad`; deleting a record raises no form event | Documentation: [form OnLoad](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload), [form data OnLoad](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-data-onload). Observed: delete |
| FS11 | `OnSave` occurs on the commands Save and Refresh and on `formContext.data.entity.save`, even with nothing changed. With unsaved changes it also occurs on leaving the form, on autosave 30 seconds after a change, on `formContext.data.save` and on `formContext.data.refresh(true)` | Documentation: [OnSave](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave). Open: whether the command Refresh then reloads the page, which loads the script libraries and raises the form's `OnLoad` again, or reads the data again only |

## Acceptance

- A form script that reads `sd_priority` from the form context and calls `Xrm.WebApi.retrieveRecord` runs the same in
  the local host and in Unified Interface
- A form script logs every event of the main form of tickets while a new ticket is created, saved twice and refreshed.
  The local host and Unified Interface log the same events in the same order
- A rebuilt bundle of the dataset control of "Active tickets" reaches the open view in the local host with no page
  reload. The view keeps its route

## Related

- [Hosts](hosts.md): the hosts that run these host services
- [Unified Interface](unified-interface.md): where Unified Interface's own host services run the frontend's controls
- [Data providers](../data/data-providers.md): what the data and metadata host services read through
- [Kernel: changes in a running development environment](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md#changes-in-a-running-development-environment):
  which changes reload a control
- [Pages and navigation](../rendering/pages-and-navigation.md): the page input that navigation opens
- [npm package](../structure/npm-package.md): the tier of host services
