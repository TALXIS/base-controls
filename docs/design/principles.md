# Principles

Principles are the stances that decide a design question anywhere in the frontend. A rule about one feature lives in the
topic of that feature, and a principle links to it instead of repeating it.

## Shared with the kernel

The kernel's [principles](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md) and the
[rules every repository shares](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md) hold here
too. The frontend relies most on these:

| Stance | Rules |
|---|---|
| Dataverse's behavior is the specification. For the frontend that is Unified Interface, the Client API and the code component contract | [PR-1](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-1), [PR-2](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-2) |
| Each behavior of Dataverse that code relies on has a row under "How Dataverse does it", with its [evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) | [PR-4](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-4) to [PR-6](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-6) |
| A consumer of the kernel never parses solution files, merges solution layers or validates. It asks the kernel | [PR-11](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-11) |
| Names come from the glossary and from Dataverse's SDK, Client API and code component contract | [CN-4](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-4) to [CN-6](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-6) |
| What exists is extended before a UI component is added | [CN-15](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-15) |

## The frontend's stances

Each stance is decided in the topics its rules belong to.

| Stance | Means | Rules |
|---|---|---|
| Declarations first | A screen that can be declared is declared. Code is for what no declaration can say | [FDC-1](rendering/declarations.md#fdc-1) to [FDC-3](rendering/declarations.md#fdc-3), [FRN-1](rendering/renderers.md#frn-1), [FRN-2](rendering/renderers.md#frn-2) |
| One look | The frontend prescribes how a workload looks, without exception | [Design system](look/design-system.md#rules) |
| The host provides | A UI component gets navigation, data, metadata, dialogs, formatting, settings and the theme from its host, and reimplements none of it | [FHS-1](hosting/host-services.md#fhs-1) to [FHS-4](hosting/host-services.md#fhs-4) |
| Same UI component in every host | A UI component runs unchanged in Unified Interface, the TALXIS host, a code app and the test harness | [FHO-1](hosting/hosts.md#fho-1), [FHO-2](hosting/hosts.md#fho-2), [FUI-3](hosting/unified-interface.md#fui-3) |
| Dataverse's contracts at the edge | The code component context, the Client API and the Web API are supported in full at the edge. The rest of the code depends only on interfaces of this repository, so a protocol of TALXIS's own can be added later | [FHS-5](hosting/host-services.md#fhs-5) to [FHS-7](hosting/host-services.md#fhs-7), [FNP-8](structure/npm-package.md#fnp-8) |
| Any back end | Dataverse, the backend and the in-memory data and metadata providers answer through the same interfaces | [FDP-1](data/data-providers.md#fdp-1) to [FDP-3](data/data-providers.md#fdp-3) |
| No rule only on a screen | A rule that a program calling the API must obey too is declared in the metadata and enforced by the back end. The frontend shows it | [FLS-1](channels/logic-on-a-screen.md#fls-1), [FLS-2](channels/logic-on-a-screen.md#fls-2), [FOC-1](channels/other-channels.md#foc-1) |
| Code is the exception | Each level of extension costs more to own than the one below it. A workload with fewer customizations is cheaper to run, support and upgrade | [FEL-1](extending/extension-levels.md#fel-1) to [FEL-3](extending/extension-levels.md#fel-3), [FGR-3](extending/guardrails.md#fgr-3) |
| Built for agents | Most code that uses the frontend is written by coding agents. The public API, the guidance for agents and the lint rules lead them to a declaration first | [FDC-3](rendering/declarations.md#fdc-3), [FGR-4](extending/guardrails.md#fgr-4), [FNP-10](structure/npm-package.md#fnp-10), [FNP-17](structure/npm-package.md#fnp-17) |
| One npm package | One npm package with one package version. Entry points separate what a workload pays for, and tiers what code may know | [FNP-1](structure/npm-package.md#fnp-1), [FNP-2](structure/npm-package.md#fnp-2), [FNP-7](structure/npm-package.md#fnp-7) |

## The runtime and its workloads

The backend and the frontend together are the TALXIS
[runtime](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#runtime). A workload is deployed to
it and changes nothing in it.

Example: the support desk shows open tickets on the frontend's map composite. A fix to the map reaches it in a new
npm package version, never as a patched copy of the frontend.

- <a id="fpr-1"></a>FPR-1 DO keep all rendering in this repository. A tool that shows a workload, a prototype tool
  included, uses this repository's shell and UI components and no renderer of its own
- <a id="fpr-2"></a>FPR-2 DO NOT let a workload change the runtime: no patched copy, no import past the public API, no
  change to the shell. A workload gets a fix or a feature from a new npm package version
- <a id="fpr-3"></a>FPR-3 DO NOT generate a project into a customer's repository for what the shell renders from
  metadata. The customer would own that code from then on

## Related

- [Purpose](purpose.md): what the frontend is for, and what it leaves to other repositories
- [Review](review.md): how a review cites these rules
- [Kernel principles](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md): the stances the
  frontend shares
- [Platform overview](https://github.com/TALXIS/metadata/blob/master/docs/platform/overview.md): the repository that
  owns each concern
