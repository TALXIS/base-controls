# Data providers

A [data provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-provider) reads and
writes records for the frontend over one protocol, and the
[metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider) reads
metadata. Both sit beneath the [host services](../hosting/host-services.md), so nothing above them knows which back end
answers.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support engineer
opens the view "Active tickets" in the local host:

| Step | What happens |
|---|---|
| 1 | The dataset control asks the data host service for the records of the view, as a query in the query model of the data tier |
| 2 | The data provider for the Web API turns the query into FetchXML, and the answer into records |
| 3 | The transport sends the request to a local environment. In a host against Dataverse, the same request goes to Dataverse |
| 4 | A developer changes the label of `sd_priority` in a source file. The metadata provider refetches the attribute, and the column header shows the new label. The open record and the unsaved input stay |

## How it works

### Data providers and metadata providers

| Kind | Answers from | Used by |
|---|---|---|
| Data provider for the Web API | Dataverse, or the Web API of the backend | Every host |
| Metadata provider over the metadata API | The metadata API, and the records of forms, views and other component instances in the data API, of Dataverse or the backend | Every host |
| Metadata provider over a metadata snapshot | Files in static storage ([kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md)) | A host whose deployment publishes a metadata snapshot |
| Data provider over a connector gateway | The API of another service, through the [connector gateway](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#connector-gateway) of the connectors repository (planned), which decides what a caller may do | A workload with nothing else from TALXIS |
| In-memory data provider and metadata provider | Sample records and sample metadata | Stories and tests of single UI components |

The data provider for the Web API turns a query into FetchXML or OData and an answer into records. Nothing above it sees
either ([FHS-5](../hosting/host-services.md#fhs-5)).

The data provider for the Web API asks for formatted values and the entities of lookups as annotations. The Web API
returns them only on request (FA02). TALXIS/backend describes each request it answers for the frontend, this one as
BP04.

A local environment imports sample records as a
[data package](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-package)
([kernel: data packages](https://github.com/TALXIS/metadata/blob/master/docs/design/libraries/data-packages.md)).

### The kernel in the browser

The [kernel](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#kernel) runs in the browser behind
the metadata provider ([FDP-3](#fdp-3)). It reads a metadata snapshot with its query library
([MS-3](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md#ms-3)),
applies user layers on Dataverse
([UL-8](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-8)) and answers the
[metadata API](https://github.com/TALXIS/metadata/blob/master/docs/design/serving/metadata-api.md) in a web worker.
Against Dataverse, it reads what the metadata provider fetched as a
[capture](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#capture) of effective metadata
([SRC-4](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-sources.md#src-4)):

| Input | The metadata provider reads it with |
|---|---|
| Entities, with their attributes, relationships and option sets | `RetrieveMetadataChanges`, from the stamp of its last read (kernel [V01](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/metadata-versions.md#how-dataverse-does-it)) |
| Forms, views, sitemaps, app modules and web resources | The data API, as records (kernel [A05](https://github.com/TALXIS/metadata/blob/master/docs/design/serving/metadata-api.md#how-dataverse-does-it)) |
| User layers | The data API, from where [user layers](../rendering/user-layers.md) are stored. A metadata snapshot never holds them ([MS-7](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md#ms-7)) |

It loads progressively, as from a metadata snapshot: the app module and its sitemap first, then what the open page
names.

### The resolution context

Effective metadata depends on who asks, and in which app module
([UL-9](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-9),
[EM-2](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md#em-2)). The
metadata provider names this
[resolution context](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#resolution-context):

| Part | Taken from |
|---|---|
| App module | The page input of the open page ([pages and navigation](../rendering/pages-and-navigation.md)) |
| User | The id of the signed-in user (FA07) |
| Teams and security roles | The user's teams, and the security roles of the user and of those teams, read through the data API. Unified Interface gives the security roles in its user settings (FA07) |

TALXIS/backend resolves metadata itself: it gets the app module with each request and the user from its token.

### Following changes of metadata

The backend reports what changed in its
[change feed](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#change-feed). Dataverse sends no
such event (FA03). The metadata provider asks `RetrieveMetadataChanges` again and reads again the forms, views and
sitemaps the screen uses, which no stamp covers (FA06). Against a metadata snapshot, it reads the file that names the
[metadata version](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-version) the
environment runs
([MS-8](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md#ms-8)).

## Rules

- <a id="fdp-1"></a>FDP-1 DO keep the interfaces of data providers and of the metadata provider free of any one
  protocol. A new back end is then a new data provider and transport, with no change to a composite, a page or the shell
- <a id="fdp-2"></a>FDP-2 DO read metadata through one metadata provider interface. A service that composes metadata for
  one host is an optimization behind it, with the same results
- <a id="fdp-3"></a>FDP-3 DO NOT parse solution files, merge solution layers, validate or describe entities, forms and
  views in the frontend's own code. The kernel does it behind the metadata provider
- <a id="fdp-4"></a>FDP-4 DO cache metadata by metadata version and resolution context, and refetch the changed
  component instances when the metadata version changes. A running screen keeps its route, its open record and the
  unsaved input
- <a id="fdp-5"></a>FDP-5 DO make the in-memory data provider and metadata provider answer the same queries and metadata
  requests as the others
- <a id="fdp-6"></a>FDP-6 DO NOT use the in-memory data provider and metadata provider outside stories and tests of
  single UI components. A prototype runs in the local host on a local environment with sample data, and nothing in a
  browser stands in for its data API
- <a id="fdp-7"></a>FDP-7 DO test the data provider for the Web API against
  [recordings](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#recording) from Dataverse, never
  against a FetchXML or OData evaluator in the frontend
- <a id="fdp-8"></a>FDP-8 DO provide a data provider over the connector gateway of the connectors repository (planned)
- <a id="fdp-9"></a>FDP-9 CONSIDER a data provider for another data source, such as a customer's API or the connectors
  of a Power Apps code app. Data that must obey the workload's rules goes through the back end instead, as a virtual
  entity
- <a id="fdp-10"></a>FDP-10 DO fetch every input of the kernel in the browser in the metadata provider, and hand over
  the answers as Dataverse sent them. The kernel parses them as on a server
- <a id="fdp-11"></a>FDP-11 DO name the signed-in user's resolution context in every request for effective metadata:
  app module, user, teams and security roles. Without it, a person sees a form assigned to other security roles
  ([E02](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md#how-dataverse-does-it))

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FA01 | `Xrm.WebApi.retrieveMultipleRecords` and `context.webAPI.retrieveMultipleRecords` take the OData query options `$select`, `$top`, `$filter`, `$expand` and `$orderby`, or a FetchXML query. They return the records and, for OData, a `nextLink`; for FetchXML, a paging cookie. A page holds 5,000 records at most, 500 for elastic entities. `context.webAPI` has only create, retrieve, retrieve multiple, update and delete | Documentation: [Xrm.WebApi.retrieveMultipleRecords](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrievemultiplerecords), [context.webAPI](https://learn.microsoft.com/power-apps/developer/component-framework/reference/webapi) |
| FA02 | The Web API returns formatted values and the entity of a lookup as annotations, only when the header `Prefer: odata.include-annotations` asks for them | Documentation: [HTTP headers](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/compose-http-requests-handle-errors#http-headers), [formatted values](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/query/select-columns#include-formatted-values-in-results) |
| FA03 | Dataverse sends no event when metadata changes. A client that caches metadata asks `RetrieveMetadataChanges` for the changes when it starts, or polls (kernel [V01 and V02](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/metadata-versions.md#how-dataverse-does-it)) | Documentation: [cache schema data](https://learn.microsoft.com/power-apps/developer/data-platform/cache-schema-data#detect-changes) |
| FA06 | `RetrieveMetadataChanges` and its `ServerVersionStamp` cover entity definitions with their attributes, relationships, alternate keys and option sets. Forms, views, sitemaps and app modules are records of the data API, and Learn documents no stamp for their changes | Documentation: [query the schema](https://learn.microsoft.com/power-apps/developer/data-platform/query-schema-definitions#process-data-returned), [cache schema data](https://learn.microsoft.com/power-apps/developer/data-platform/cache-schema-data). Assumed: publishing a form doesn't change the stamp |
| FA07 | `Xrm.Utility.getGlobalContext().userSettings` gives the user's id and `roles`: the security roles assigned to the user and to the teams the user belongs to, each with its id and name. `roles` exists in Unified Interface only | Documentation: [userSettings](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-utility/getglobalcontext/usersettings) |

## Acceptance

- With no network, the local host renders the support desk from the source files of its solutions on disk, served by a
  local environment
- A data provider for a back end without the Web API is added with no change in the composites, the pages or the shell
- A changed label of `sd_priority`, a moved field and an added view reach the running screen within the budget in
  [performance](../structure/performance.md)
- The view "Active tickets" renders the same against Dataverse and against a local environment, with no change in the
  frontend
- In one browser, two people with different security roles open the main form of tickets in turn, in the TALXIS host on
  Dataverse. Each gets the form their security roles allow

## Related

- [Host services](../hosting/host-services.md): the data and metadata host services, and the transport
- [Hosts](../hosting/hosts.md): which back end each host uses
- [Performance](../structure/performance.md): the budgets of a first render and of a change of metadata
- [Kernel: metadata sources](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-sources.md):
  captures of a live environment
- [Kernel: effective metadata](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md):
  resolution contexts
