# Data providers

Where records and metadata come from: Dataverse, the TALXIS backend, a connector gateway, or in-memory sample records
for stories and tests of single UI components.

## Example

## How it works

## Rules

<!-- F088 -->
- DO let a second protocol, one that TALXIS controls, be added as a transport, a data provider and a metadata provider,
  with no change to a composite, a page or the shell

<!-- F110 -->
- DO reach a back end through a data provider and a metadata provider. The first data provider and metadata provider
  speak the data API and the metadata API of the reference platform, which the reference platform and the backend both
  answer

<!-- F111 -->
- DO run unchanged against the reference platform, against the backend and against in-memory data and
  metadata providers with sample data

<!-- F112 -->
- DO read metadata through one metadata provider interface. A service that composes metadata for one host is an
  optimization behind that interface; the frontend depends on the interface, not on the service

<!-- F113 -->
- DO offer a data provider over the connector gateway of the planned connectors repository, so that a workload reads and
  writes another service's data with no back end from TALXIS. The gateway decides what a caller may do

<!-- F114 -->
- CONSIDER data providers for other data sources: a protocol of TALXIS's own, an API of a customer. A rule on such data
  is still the back end's to enforce

<!-- F115 -->
- DO NOT parse solution files, merge solution layers or validate declarations in the browser. A form arrives from the
  data API as the kernel resolved it

<!-- F116 -->
- DO follow changes of metadata: when the metadata changes, the frontend refetches the changed component instances of
  the running workload and keeps the route, the open record and what the user typed

<!-- F265 -->
- DO read and write records through data providers. A data provider owns its protocol: the data provider for the
  reference platform turns a query into FetchXML or OData and an answer into records, and nothing above it sees either

<!-- F266 -->
- DO keep the data provider interface free of any one protocol, so that a data provider is written for an API of a
  customer, for a protocol of TALXIS's own, or for a connector

<!-- F267 -->
- DO provide a data provider over the connector gateway of the planned connectors repository, usable in a workload that
  has nothing else from TALXIS. Data that should obey the workload's rules is better reached through the back end, which
  can present a remote data source as a virtual entity

<!-- F268 -->
- DO provide in-memory data and metadata providers that answer the same queries and metadata requests as every
  other data provider and metadata provider, over sample records. Stories, tests and prototypes use them

<!-- F269 -->
- DO provide a stand-in for the protocol of the reference platform beneath its data provider: it evaluates FetchXML and
  OData and answers in the reference platform's shapes. It serves tests of that data provider and controls written
  against the client API, and nothing else depends on it

<!-- F270 -->
- DO read metadata through the metadata provider. An implementation exists for the data API and the metadata API of the
  reference platform; one that uses a composed service of a deployment is an optimization with the same results

<!-- F271 -->
- DO cache metadata by metadata version and refetch what changed when the back end reports a change of metadata. A
  running screen keeps its route, its record and its unsaved input

<!-- F272 -->
- DO NOT keep a second description of entities, forms or views in the frontend. Sample data is data; it comes as a
  data package, the format of Dataverse's Configuration Migration tool

## How Dataverse does it

## Acceptance

<!-- F090 -->
Test: a data provider for a back end that does not speak the protocol of the reference platform is added, and nothing
above the data tier changes.

<!-- F117 -->
Test: a host pointed at a local back end renders a workload from its source files on disk, and a changed label
appears without a reload.

<!-- F423 -->
- with no network, a local host renders a workload from the source files of its solutions on disk, served by a
  local back end

<!-- F424 -->
- a changed label, a moved field and an added view appear on the running screen within the budget below, with the route,
  the record and unsaved input kept

<!-- F425 -->
- the same workload runs against the reference platform with no change in the frontend

<!-- F426 -->
- a data provider for a data source that does not speak the protocol of the reference platform is added, and nothing
  in the composites, the pages or the shell changes

## Related

<!-- F273 -->
What the frontend asks of a back end is listed, request by request, in the reference of
[TALXIS/backend](https://github.com/TALXIS/backend).
