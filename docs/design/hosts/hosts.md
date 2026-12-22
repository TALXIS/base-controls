# Hosts

A [host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host) is the web page a UI component
runs in, with the [host services](host-services.md) it gives the UI component. The frontend runs in Unified Interface,
in the TALXIS host, in a local host and in code apps, from one code base.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), the dataset
control of the view "Active tickets" runs in five places from one npm package version:

| Where | What runs it |
|---|---|
| Unified Interface | A control binding on the view, in a Dataverse environment ([Unified Interface](unified-interface.md)) |
| The TALXIS host | The shell and the pages of this repository, against Dataverse or the backend |
| A local host | The same shell, against a local environment with sample data, both started by `txc` ([running the local stack](https://github.com/TALXIS/cli/blob/master/docs/design/local-stack/running-the-local-stack.md)) |
| A Power Apps code app | A layout of its own, which mounts the host services of this repository |
| The test harness | A test of the dataset control, over the in-memory data provider and metadata provider |

## How it works

### What each host brings

| Host | Shell and pages | Host services | Back end |
|---|---|---|---|
| Unified Interface | Its own | Its own | Dataverse |
| TALXIS host | This repository's | This repository's | Dataverse or the backend, at the addresses of its deployment |
| Local host | This repository's | This repository's | A [local environment](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#environment) of the backend, on the same machine |
| Code app | Its own layout, with pages of this repository where it wants them | This repository's | As for the TALXIS host |
| Power Apps code app | Its own layout | This repository's, mounted by the code app | Dataverse, through the Power Apps client library for code apps ([FH01](power-apps-code-apps.md#how-dataverse-does-it)) |

The TALXIS host is one static website: the shell, the pages and the host services, with no server of its own. In Unified
Interface, the tiers from composites down run as controls, inside a shell and host services that Unified Interface owns
([tiers](../structure/tiers.md)).

### The test harness

The test harness is not a host. It runs UI components in tests over the host services of this repository and the
in-memory data provider and metadata provider. It has no shell, no pages and no back end. How a control written for the
Client API gets its data there is open ([testing](../structure/testing.md#how-it-works)). The Power Platform CLI has a
test harness of the same kind for code components (FH02).

### Prototypes

A prototype is the local host on a local environment with sample data ([FDP-6](../data/data-providers.md#fdp-6)). It
shows the product's own UI components. TALXIS/designkit builds prototypes this way from the source files of a workload,
with no renderer of its own ([principles](../principles.md)).

## Rules

- <a id="fho-1"></a>FHO-1 DO ship each UI component from one code base to run in Unified Interface, the TALXIS host,
  code apps and the test harness
- <a id="fho-2"></a>FHO-2 DO keep two hosts identical in look and behavior where both render the same declaration. A
  difference is a defect, or a limit of one host documented with it
- <a id="fho-3"></a>FHO-3 DO build the TALXIS host and the local host from the same shell, pages and host services. Each
  adds its addresses, its sign-in and its deployment, and nothing a user sees
- <a id="fho-4"></a>FHO-4 DO give a code app and the test harness the host services of this repository. Neither needs
  the shell

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FH02 | The test harness of the Power Platform CLI runs a code component in a browser, with inputs typed by hand or read from a CSV file. Calls to `context.webAPI`, and dataset paging, sorting and filtering, throw there. Navigation and utility methods aren't available. `updatedProperties` stays empty, and lookup and option set attributes get minimal metadata | Documentation: [debug code components](https://learn.microsoft.com/power-apps/developer/component-framework/debugging-custom-controls) |

## Acceptance

- An acceptance scenario of the support desk passes in Unified Interface, the TALXIS host and the local host, for every
  declaration all three render
- The dataset control of "Active tickets" moves between Unified Interface, the TALXIS host and the test harness
  unchanged, its manifest included
- TALXIS/designkit renders the support desk with the shell, the pages and the host services of this repository. It holds
  no Client API implementation and no query evaluator of its own

## Related

- [Host services](host-services.md): what every host gives a UI component
- [Unified Interface](unified-interface.md): how a control takes the place of what Unified Interface draws
- [Power Apps code apps](power-apps-code-apps.md): the frontend in a code app that Power Apps hosts
- [Data providers](../data/data-providers.md): the back ends behind a host
- [Testing](../structure/testing.md): the test harness and acceptance scenarios in every host
- [TALXIS repositories](https://github.com/TALXIS/metadata/blob/master/docs/platform/repositories.md): the repositories
  behind each host
