# Data providers

A [data provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-provider) reads and
writes records for the frontend over one protocol, and the
[metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider) reads
metadata. Both sit beneath the [host services](../hosting/host-services.md), so nothing above them knows which back end
answers.

The first data provider and metadata provider speak Dataverse's Web API, which Dataverse and the backend both answer.
Others serve a metadata snapshot, a connector gateway, and stories and tests of single UI components.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support agent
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
| Metadata provider over a metadata snapshot | Files in static storage, read with the kernel in the browser, progressively or completely ([kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md)) | A host whose deployment publishes a metadata snapshot |
| Data provider over a connector gateway | The API of another service, through a gateway that decides what a caller may do | A workload with nothing else from TALXIS |
| In-memory data provider and metadata provider | Sample records and sample metadata | Stories and tests of single UI components |

Each data provider and metadata provider owns its protocol. The data provider for the Web API turns a query into
FetchXML or OData, and an answer into records. Nothing above it sees either
([FHS-5](../hosting/host-services.md#fhs-5)). TALXIS/backend describes, request by request, what it answers for the
frontend.

### The kernel in the browser

The frontend's own code never parses solution files, merges solution layers or validates. Where the browser needs one of
these, the [kernel](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#kernel) runs there behind
the metadata provider:

| Need | The kernel |
|---|---|
| A metadata snapshot in static storage | Reads it, with its query library ([MS-3](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md#ms-3)) |
| User layers on Dataverse | Applies them ([UL-8](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-8)) |
| Metadata requests on Dataverse | Answers the [metadata API](https://github.com/TALXIS/metadata/blob/master/docs/design/serving/metadata-api.md) in a web worker |

### Following changes of metadata

The metadata provider caches metadata by
[metadata version](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-version). The
backend reports what changed in its
[change feed](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#change-feed). Dataverse sends no
such event: the metadata provider asks for the changes since its last stamp (FA03, FA04). The budget for a change to
reach a running screen is in [performance](../structure/performance.md).

### Sample data

Sample records come as a
[data package](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-package), the format of
Dataverse's Configuration Migration tool, which a local environment imports
([kernel: data packages](https://github.com/TALXIS/metadata/blob/master/docs/design/libraries/data-packages.md)).

## Rules

- <a id="fdp-1"></a>FDP-1 DO keep the interfaces of data providers and of the metadata provider free of any one
  protocol. A new back end is then a new data provider and transport, with no change to a composite, a page or the shell
- <a id="fdp-2"></a>FDP-2 DO read metadata through one metadata provider interface. A service that composes metadata for
  one host is an optimization behind it, with the same results
- <a id="fdp-3"></a>FDP-3 DO NOT parse solution files, merge solution layers or validate in the frontend's own code.
  Where the browser needs it, the kernel does it behind the metadata provider
- <a id="fdp-4"></a>FDP-4 DO cache metadata by metadata version, and refetch the changed component instances when a
  change is reported. A running screen keeps its route, its open record and the unsaved input
- <a id="fdp-5"></a>FDP-5 DO answer the same queries and metadata requests in the in-memory data provider and
  metadata provider as every other data provider and metadata provider
- <a id="fdp-6"></a>FDP-6 DO NOT use the in-memory data provider and metadata provider outside stories and tests of
  single UI components. A prototype runs in the local host on a local environment with sample data, as the product will
- <a id="fdp-7"></a>FDP-7 DO NOT keep a second description of entities, forms or views in the frontend. Sample records
  come as a data package
- <a id="fdp-8"></a>FDP-8 DO test the data provider for the Web API against
  [recordings](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#recording) from Dataverse, never
  against a FetchXML or OData evaluator written for the frontend
- <a id="fdp-9"></a>FDP-9 DO provide a data provider over a connector gateway. A workload with nothing else from TALXIS
  then reads and writes the data of another service
- <a id="fdp-10"></a>FDP-10 CONSIDER a data provider for another data source, such as a customer's API or the connectors
  of a Power Apps code app. Data that must obey the workload's rules goes through the back end instead, as a virtual
  entity (FA05)

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FA01 | `Xrm.WebApi.retrieveMultipleRecords` and `context.webAPI.retrieveMultipleRecords` take OData query options or a FetchXML query, and return the records with a link to the next page. `context.webAPI` has only create, retrieve, retrieve multiple, update and delete | Documentation: [Xrm.WebApi.retrieveMultipleRecords](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrievemultiplerecords), [context.webAPI](https://learn.microsoft.com/power-apps/developer/component-framework/reference/webapi) |
| FA02 | The Web API returns formatted values, the entity of a lookup and FetchXML paging cookies as annotations, only when the header `Prefer: odata.include-annotations` asks for them | Documentation: [request annotations](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/compose-http-requests-handle-errors#http-headers), [formatted values](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/query/select-columns#include-formatted-values-in-results) |
| FA03 | Dataverse sends no event when metadata changes. A client that caches metadata asks `RetrieveMetadataChanges` for the changes when it starts, or polls (kernel [V01 and V02](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/metadata-versions.md#how-dataverse-does-it)) | Documentation: [cache schema data](https://learn.microsoft.com/power-apps/developer/data-platform/cache-schema-data) |
| FA04 | The Web API can return the annotation `Microsoft.Dynamics.CRM.globalmetadataversion` with an answer. Its value changes whenever metadata changes | Documentation: [request annotations](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/compose-http-requests-handle-errors#http-headers) |
| FA05 | A virtual entity shows the records of an external data source as an entity of Dataverse, through plug-ins installed as a solution. Every client of the Web API reads it as any other entity | Documentation: [virtual entities](https://learn.microsoft.com/power-apps/developer/data-platform/virtual-entities/get-started-ve) |

## Acceptance

- Adding a data provider for a back end that doesn't speak the Web API changes nothing in the composites, the pages or
  the shell
- With no network, the local host renders the support desk from the source files of its solutions on disk, served by a
  local environment
- A changed label of `sd_priority`, a moved field and an added view reach the running screen within the budget in
  [performance](../structure/performance.md). The route, the open record and the unsaved input stay
- The view "Active tickets" renders the same against Dataverse and against a local environment, with no change in the
  frontend

## Related

- [Host services](../hosting/host-services.md): the data and metadata host services, and the transport
- [Hosts](../hosting/hosts.md): which back end each host uses
- [Performance](../structure/performance.md): the budget for following a change of metadata
- [Kernel: metadata API](https://github.com/TALXIS/metadata/blob/master/docs/design/serving/metadata-api.md): the
  metadata requests the metadata provider makes
- [Kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md):
  metadata read from static storage
- [Kernel: metadata versions](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/metadata-versions.md):
  metadata version stamps and the change feed
- [Platform overview](https://github.com/TALXIS/metadata/blob/master/docs/platform/overview.md): the seams between the
  kernel, the backend and the frontend
