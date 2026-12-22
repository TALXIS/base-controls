# Power Apps code apps

A Power Apps code app is a code app that Power Apps hosts. The
[UI components](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component) of the frontend
run in it as in every other [host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host).

## How it works

A [code app](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#code-app) is the last level of
extension ([extension levels](../extending/extension-levels.md)). A Power Apps code app gets the same UI components and
host services, with a transport over the Power Apps client library for code apps. Its TypeScript types are generated
from the same metadata
([kernel: code generation](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/code-generation.md)).

Open: whether a Power Apps code app can reach a local environment (BF01). If it can't, such a code app needs a data tier
of its own over the Web API.

## Rules

- <a id="fca-1"></a>FCA-1 DO keep a Power Apps code app working as a host. Many developers who come from Dataverse start
  there
- <a id="fca-2"></a>FCA-2 DO NOT let a Power Apps code app build its own code component context or its own stand-in for
  the Client API. It mounts the host services of this repository

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FH01 | A Power Apps code app runs in the Power Apps host, which signs the user in with Microsoft Entra ID and loads the code app. The Power Apps client library for code apps reaches data through Power Platform connectors, Dataverse among them | Documentation: [code apps architecture](https://learn.microsoft.com/power-apps/developer/code-apps/architecture), [connect a code app to Dataverse](https://learn.microsoft.com/power-apps/developer/code-apps/how-to/connect-to-dataverse) |
| BF01 | Learn describes code apps reaching Dataverse only through data sources added with the Power Apps CLI and the Power Apps client library, and running locally with the Power Apps CLI against an environment of the tenant. Whether the client library can address a host outside Microsoft's clouds is not documented | Open. Documentation: [connect a code app to Dataverse](https://learn.microsoft.com/power-apps/developer/code-apps/how-to/connect-to-dataverse), [run a code app locally](https://learn.microsoft.com/power-apps/developer/code-apps/how-to/create-an-app-from-scratch#step-3-run-the-app-locally) |

## Related

- [Hosts](hosts.md): a Power Apps code app beside the other hosts
- [Extension levels](../extending/extension-levels.md): a code app as the last level
- [npm package](../structure/npm-package.md): the peer dependencies that a code app installs
