# Level 2: a Power Apps code app

A code app is a React app that Power Apps hosts, set up with `power.config.json` and the `@microsoft/power-apps` package. To the library it is a React app: read `levels/react-app.md` and build it the same way, with `App` at the root and everything that file lists as missing still missing. There is no `window.Xrm` and no PCF context.

What differs is the data. A code app reaches Dataverse and its connectors through the services it generates, not through `window.Xrm`, and the library has no code-app support of its own yet.

- **`FetchXmlDataProvider` does not work.** It loads through `window.Xrm`, which only the library's stand-in fills, and that throws. The same goes for every Dataverse or TALXIS store.
- **Records come through a provider of your own.** Subclass `DataProvider`: `getDataAsync` calls the generated service with the provider's sorting, filtering, search and page, and `onRecordSave` writes back through it (`data-providers.md`, "Your own `DataProvider`"). The service does not throw when the server refuses a save, it returns `success: false` with an `error`: return that from `onRecordSave` as `success: false` with `errors`, or throw, or the grid shows the save as done. For a short list loaded once, a `MemoryDataProvider` over the service's rows is enough.
- **Shape the rows as raw records.** The id goes under the column that `metadata.PrimaryIdAttribute` names, and each value is shaped as its data type expects (`data-providers.md`, "Data types").
- **Set the user's culture yourself.** The host hands the library nothing, so pass `userSettings` to `App`.
- **Personal views** use `createLocalStorageUserQueriesModule`; **task plans and the Gantt's modules** use their memory stores. Any of them can take a store of your own over the generated services.

## Coming from 1.x

Nothing to migrate: code apps came after `@talxis/base-controls` 1.x.
