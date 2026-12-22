# Data providers

A [data provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-provider) reads and
writes records for the frontend over one protocol. It sits beneath the [host services](../hosts/host-services.md), so
nothing above it knows which back end answers.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support engineer
opens the view "Active tickets" in the local host:

| Step | What happens |
|---|---|
| 1 | The dataset control asks the data host service for the records of the view, as a query in the query model of the data tier |
| 2 | The data provider for the Web API turns the query into FetchXML, and the answer into records |
| 3 | The transport sends the request to a local environment. In a host against Dataverse, the same request goes to Dataverse |

## How it works

| Kind | Answers from | Used by |
|---|---|---|
| Data provider for the Web API | Dataverse, or the Web API of the backend | Every host |
| Data provider over a connector gateway | The API of another service, through the [connector gateway](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#connector-gateway) of the connectors repository (planned), which decides what a caller may do | A workload with nothing else from TALXIS |
| In-memory data provider | Sample records | Stories and tests of single UI components |

The data provider for the Web API turns a query into FetchXML or OData and an answer into records. Nothing above it sees
either ([FCX-1](../hosts/code-component-context-and-client-api.md#fcx-1)).

The data provider for the Web API asks for formatted values and the entities of lookups as annotations. The Web API
returns them only on request (FA02). TALXIS/backend describes each request it answers for the frontend, this one as
BP04.

A local environment imports sample records as a
[data package](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-package)
([kernel: data packages](https://github.com/TALXIS/metadata/blob/master/docs/design/libraries/data-packages-library.md)).

## Rules

- <a id="fdp-1"></a>FDP-1 DO keep the interfaces of data providers and of the metadata provider free of any one
  protocol. A new back end is then a new data provider and transport, with no change to a composite, a page or the shell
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

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FA01 | `Xrm.WebApi.retrieveMultipleRecords` and `context.webAPI.retrieveMultipleRecords` take the OData query options `$select`, `$top`, `$filter`, `$expand` and `$orderby`, or a FetchXML query. They return the records and, for OData, a `nextLink`; for FetchXML, a paging cookie. A page holds 5,000 records at most, 500 for elastic entities. `context.webAPI` has only create, retrieve, retrieve multiple, update and delete | Documentation: [Xrm.WebApi.retrieveMultipleRecords](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-webapi/retrievemultiplerecords), [context.webAPI](https://learn.microsoft.com/power-apps/developer/component-framework/reference/webapi) |
| FA02 | The Web API returns formatted values and the entity of a lookup as annotations, only when the header `Prefer: odata.include-annotations` asks for them | Documentation: [HTTP headers](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/compose-http-requests-handle-errors#http-headers), [formatted values](https://learn.microsoft.com/power-apps/developer/data-platform/webapi/query/select-columns#include-formatted-values-in-results) |

## Acceptance

- With no network, the local host renders the support desk from the source files of its solutions on disk, served by a
  local environment
- A data provider for a back end without the Web API is added with no change in the composites, the pages or the shell
- The view "Active tickets" renders the same against Dataverse and against a local environment, with no change in the
  frontend

## Related

- [Metadata provider](metadata-provider.md): how the frontend reads metadata
- [Host services](../hosts/host-services.md): the data and metadata host services, and the transport
- [Hosts](../hosts/hosts.md): which back end each host uses
- [Testing](../structure/testing.md): what runs on the in-memory data provider and metadata provider
