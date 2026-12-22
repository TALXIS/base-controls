# Code component context and Client API

Dataverse's contracts with existing code are documented: the context of a
[code component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#code-component), the
[Client API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#client-api) and the Web API. The
frontend supports them in full at its edge and builds them from the [host services](host-services.md). So a control
written for Unified Interface runs in every
[host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host).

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
([FCX-4](#fcx-4)).

## How it works

Each of Dataverse's contracts lives in one place at the edge of the frontend:

| Contract | Lives only in |
|---|---|
| The lifecycle, manifest and parameters of a code component | The entry points of controls, and the control loader |
| The Client API and the form context | Their implementation over the host services |
| The Web API, its annotations, and FetchXML as text | The data provider for the Web API, and its transport |
| Dataverse's metadata shapes and requests | The metadata provider |
| FormXml, the layout of a view, sitemap XML and command XML | The kernel, behind the [metadata provider](../data/metadata-provider.md) |

Behind the edge, code uses what this repository owns: the data tier's records, TypeScript types and query model, typed
composite definitions and host service interfaces.

## Rules

- <a id="fcx-1"></a>FCX-1 DO keep each of Dataverse's contracts in the place that [the edge](#how-it-works) gives it
- <a id="fcx-2"></a>FCX-2 DO build the code component context and the Client API from the host services, never the host
  services from them. Otherwise every host would have to imitate Unified Interface
- <a id="fcx-3"></a>FCX-3 DO implement every member of the code component context and the Client API that FS01 and FS02
  list. Each behaves as FS03 and FS05 to FS11 describe
- <a id="fcx-4"></a>FCX-4 DO make a call that a host doesn't implement fail with an error that names the call. A call
  that returns nothing looks like an empty answer
- <a id="fcx-5"></a>FCX-5 DO put each addition to the Client API in one documented namespace of its own
- <a id="fcx-6"></a>FCX-6 DO NOT use an addition to the Client API in a UI component meant to run in Unified Interface,
  which doesn't have it
- <a id="fcx-7"></a>FCX-7 DO run form scripts and command scripts isolated from the host's own global variables

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FS01 | The context of a code component has `client`, `copilot`, `device`, `events`, `factory`, `formatting`, `mode`, `navigation`, `parameters`, `resources`, `updatedProperties`, `userSettings`, `utils`, `webAPI` and `fluentDesignLanguage`, which the theming reference documents. Learn's pages for `webAPI`, `navigation` and `utils` name app modules as their host (`webAPI` portals too), while the API index lists `navigation` for canvas apps as well. The theming guide also uses `context.appSettings`, which the context reference doesn't list | Documentation: [context](https://learn.microsoft.com/power-apps/developer/component-framework/reference/context), [API reference](https://learn.microsoft.com/power-apps/developer/component-framework/reference/), [theming](https://learn.microsoft.com/power-apps/developer/component-framework/reference/theming) |
| FS02 | The Client API has the namespaces `Xrm.App`, `Xrm.Copilot`, `Xrm.Device`, `Xrm.Encoding`, `Xrm.Navigation`, `Xrm.Panel`, `Xrm.Utility` and `Xrm.WebApi`. A form script gets the form context from the execution context with `getFormContext()`. `Xrm.Page` is deprecated | Documentation: [Xrm object](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-xrm), [form context](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-form-context) |
| FS03 | A form names its script libraries, which are JavaScript web resources, and its event handlers. Each event handler names an event, such as OnLoad, OnSave or OnChange, a library and a function, and says whether the execution context is the first parameter | Documentation: [configure form event handlers](https://learn.microsoft.com/power-apps/maker/model-driven-apps/configure-event-handlers-legacy), [execution context](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/clientapi-execution-context) |
| FS04 | In the designer of a custom page, a code component's calls to `webAPI` and `navigation` fail with the message "Method not implemented". Once the custom page is published, they work | Documentation: [code components on a custom page](https://learn.microsoft.com/power-apps/maker/model-driven-apps/page-code-components) |
| FS05 | A setting has a default value. An environment value and a value for one app module may override it, as the setting allows. `getCurrentAppSetting` returns the value for the current app module, else the environment value, else the default; a setting that allows no override returns its default | Documentation: [settings](https://learn.microsoft.com/power-apps/maker/data-platform/create-edit-configure-settings), [getCurrentAppSetting](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/get-update-setting-value-using-code) |
| FS06 | A code component implements `init`, `updateView` and `destroy`, and optionally `getOutputs`. The host calls `updateView` whenever a value of the property bag changes: an attribute value, a dataset, the size of the container once `trackContainerResize(true)` asked for it, or the control's label and visibility. The code component calls `notifyOutputChanged`, and the host then calls `getOutputs` | Documentation: [code components](https://learn.microsoft.com/power-apps/developer/component-framework/custom-controls-overview#component-implementation), [StandardControl](https://learn.microsoft.com/power-apps/developer/component-framework/reference/control), [trackContainerResize](https://learn.microsoft.com/power-apps/developer/component-framework/reference/mode/trackcontainerresize) |
| FS07 | The Client API raises events on the form (`OnLoad`, `Loaded`, `OnSave`), on its data (`OnLoad`), on attributes (`OnChange`), on tabs (`TabStateChange`), on lookups (`PreSearch`, `OnLookupTagClick`), on grids and subgrids, on IFRAMEs, on code components (`OnOutputChange`) and on business process flows. An `OnSave` handler can cancel the save through its event arguments. Handlers of `OnLoad` and `OnSave` may return a promise, which the form waits for up to a timeout once a setting of the app module turns this on | Documentation: [events](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events), [OnSave](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave), [asynchronous handlers](https://learn.microsoft.com/power-apps/maker/model-driven-apps/design-performant-forms#async-support-in-form-onload-and-form-onsave-events) |
| FS08 | A setting holds a number, a string or a yes/no value, which can't change once the setting exists, and has a release level, generally available or preview. A value for an app module takes effect once the app module is published again | Documentation: [settings](https://learn.microsoft.com/power-apps/maker/data-platform/create-edit-configure-settings#setting-definition) |
| FS09 | Open: whether an inactive `settingdefinition` record changes what its setting returns. Two recordings saw no change, also after the app module was published and after 10 minutes. The setting still returned its values for the app module and the environment, and took new ones. An older observation says it returns its default value over every value for an app module | Open. Observed for no change: recordings of 9.2.26112, 2026-12 |
| FS10 | The form's `OnLoad` occurs when the form loads and again once a new record is first saved. The data's `OnLoad` occurs when the form loads, on `formContext.data.refresh` and after a save that changed data. Saving an existing record raises no form `OnLoad`; deleting a record raises no form event | Documentation: [form OnLoad](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onload), [form data OnLoad](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-data-onload). Observed: delete |
| FS11 | `OnSave` occurs on the commands Save and Refresh and on `formContext.data.entity.save`, even with nothing changed. With unsaved changes it also occurs on leaving the form, on autosave 30 seconds after a change, on `formContext.data.save` and on `formContext.data.refresh(true)` | Documentation: [OnSave](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/form-onsave). Open: whether the command Refresh then reloads the page, which loads the script libraries and raises the form's `OnLoad` again, or reads the data again only |

## Acceptance

- A form script that reads `sd_priority` from the form context and calls `Xrm.WebApi.retrieveRecord` runs the same in
  the local host and in Unified Interface
- A form script logs every event of the main form of tickets while a new ticket is created, saved twice and refreshed.
  The local host and Unified Interface log the same events in the same order

## Related

- [Host services](host-services.md): what the code component context and the Client API are built from
- [Hosts](hosts.md): Unified Interface among the hosts of the frontend
- [Unified Interface](unified-interface.md): where Unified Interface's own host services run the frontend's controls
- [Where logic belongs](../extending/where-logic-belongs.md): when a form script or a command script is the right place
