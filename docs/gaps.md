# Gaps

Gaps are what the design asks for and the code doesn't do, by milestone of the [roadmap](roadmap.md). The design
documents carry no status, so this is the one document that describes the code as it is.

Each row links the rule it misses and doesn't repeat it. The Code column says what the code does instead.
[CN-23 to CN-27](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#documents) are the rules
for this file.

The code was read, not run, on the branch `users/dominik.brych/grid-gantt` at `f87107d` and on the TALXIS host as
deployed. That branch becomes the next major npm package version.

## 1. One npm package that installs

| Id | Design | Code |
|---|---|---|
| C101 | [npm package](design/structure/npm-package.md#acceptance): a new project installs the published npm package | The data tier is a dependency on a file path inside the repository, which the packed npm package doesn't carry |
| C102 | [FNP-16](design/structure/npm-package.md#fnp-16) | The data tier is a prebuilt archive under `vendor/`. `./data` re-exports it |
| C103 | [FTS-1](design/structure/testing.md#fts-1) | No unit or UI component tests. Checks exist for tiers, exports, documents and a consumer build |
| C104 | [FRN-6](design/rendering/renderers.md#frn-6), [FNP-14](design/structure/npm-package.md#fnp-14) | `Form` and `FormV2` are both exported. An older FetchXML data provider and newer strategies coexist. `legacy/` is exported |
| C105 | [FNP-10](design/structure/npm-package.md#fnp-10), [FNP-11](design/structure/npm-package.md#fnp-11) | The root entry point exports implementation classes beside UI components |
| C106 | Releases come from `master` ([releasing](releasing.md)) | The composites the design describes exist on one long-lived branch only |
| C107 | The [controller](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#controller) named as the glossary gives it ([CN-4](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-4)) | The code and the guidance for agents name the controller `Runtime`, with `RuntimeHost` and `useRuntime` |
| C108 | [FNP-5](design/structure/npm-package.md#fnp-5) | `package.json` says "MIT"; `LICENSE.md` holds a TALXIS license of its own. Checked on `master` at `5580759` |

## 2. Rendering of declarations

| Id | Design | Code |
|---|---|---|
| C201 | [FRN-4](design/rendering/renderers.md#frn-4) | `XrmForm` picks the control by the attribute type. The `classid` is parsed and not used |
| C202 | [FRN-4](design/rendering/renderers.md#frn-4): a cell without an attribute | A subgrid, a quick view or a web resource shows a fixed bar |
| C203 | [FRN-1](design/rendering/renderers.md#frn-1): header, footer, events, script libraries, form selection | Not drawn, not run |
| C204 | [FRN-1](design/rendering/renderers.md#frn-1): views from saved queries | Views are handed in as objects by a callback. No composite takes a saved query |
| C205 | [FRN-1](design/rendering/renderers.md#frn-1): commands | `Ribbon` takes commands from a callback |
| C206 | [FRN-1](design/rendering/renderers.md#frn-1): navigation from the sitemap, the shell from the app module | None in this repository |
| C207 | [FRN-1](design/rendering/renderers.md#frn-1): dashboards and charts | None |
| C208 | [FRN-5](design/rendering/renderers.md#frn-5) | Dropped or replaced by a generic bar |
| C209 | [FUI-1](design/hosting/unified-interface.md#fui-1), [FUI-7](design/hosting/unified-interface.md#fui-7) | Entry points exist for a field, a dataset and a form (`PcfFieldBindingEntry`, `PcfDatasetBindingEntry`, `PcfXrmFormEntry`). The form entry point needs a script of the workload to supply the FormXml, the attributes and the entity metadata, and a callback to save. The controls on the entry points are packaged outside this repository |
| C210 | [FUI-9](design/hosting/unified-interface.md#fui-9) | No report |
| C211 | [FRN-3](design/rendering/renderers.md#frn-3), [FHS-5](design/hosting/host-services.md#fhs-5) | The lookup field control parses the FetchXML of its lookup view with `DOMParser` and `FetchXmlBuilder` to add the search text (`useFetchXml`). Checked on `master` at `5580759` |

## 3. Host services and shell

| Id | Design | Code |
|---|---|---|
| C301 | [FHS-4](design/hosting/host-services.md#fhs-4), [FHS-7](design/hosting/host-services.md#fhs-7) | The shapes exist (`createXrm`, `createPcfContext`). Web API, entity metadata and navigation calls throw "not implemented" |
| C302 | [FPR-1](design/principles.md#fpr-1), [FHO-3](design/hosting/hosts.md#fho-3) | Shell and pages are in the TALXIS host, tied to its addresses, its sign-in and its global variables |
| C303 | [FHS-3](design/hosting/host-services.md#fhs-3): the control loader and the script loader | In the TALXIS host. In this repository a nested control can be loaded by manifest for the attribute type of a field only |
| C304 | [FHS-2](design/hosting/host-services.md#fhs-2) | `window.Xrm` is read directly in about fifteen places. The data tier tests for one particular host |
| C305 | [FDP-5](design/data/data-providers.md#fdp-5) | The in-memory data provider applies one level of filter conditions. There is no in-memory Xrm; consumers wrote their own |
| C306 | [FHS-8](design/hosting/host-services.md#fhs-8) | Several calls return nothing |
| C307 | [FPR-1](design/principles.md#fpr-1), [FDP-6](design/data/data-providers.md#fdp-6) | One prototype tool carries its own shell, pages, in-memory Xrm and solution reader |
| C308 | [FHO-6](design/hosting/hosts.md#fho-6) | The starter for a hosted code app writes its own slice of the context of the code component contract, and reads data through generated services outside the host services |

## 4. Any back end

| Id | Design | Code |
|---|---|---|
| C401 | [FDP-2](design/data/data-providers.md#fdp-2) | Two metadata providers: one over the Client API of Unified Interface, one over a composed service of the TALXIS host. Neither uses the metadata API directly |
| C402 | [FHS-4](design/hosting/host-services.md#fhs-4) | One seam exists in the newer strategies (`IDataverseTransport`); the rest calls `Xrm.WebApi` or `context.webAPI` directly |
| C403 | [FDP-4](design/data/data-providers.md#fdp-4) | No mechanism |
| C404 | [FHS-5](design/hosting/host-services.md#fhs-5), [FDP-1](design/data/data-providers.md#fdp-1), [FNP-8](design/structure/npm-package.md#fnp-8) | Records travel in the Web API's shape with its annotations (`IRawRecord`), entity metadata in the Xrm shape, views as FetchXML text. Composites read the context of the code component contract directly |
| C405 | [FHS-6](design/hosting/host-services.md#fhs-6) | The context of the code component contract is the interface of the host services; no interface lies beneath it |

## 5. One look

| Id | Design | Code |
|---|---|---|
| C501 | [FDS-1](design/look/design-system.md#fds-1) | Styles are written per UI component against a theme object. No tokens |
| C502 | [FDS-2](design/look/design-system.md#fds-2) | The theme builder takes three colors. The TALXIS host has a theme of its own with more settings, outside this repository |
| C503 | [FDS-5](design/look/design-system.md#fds-5) | The TALXIS host fixes its regions to white |
| C504 | [FDS-7](design/look/design-system.md#fds-7) | Partly applied in the grid |
| C505 | [FDS-8](design/look/design-system.md#fds-8) | Two are loaded side by side in the TALXIS host |
| C506 | [FTS-2](design/structure/testing.md#fts-2) | No comparison of rendered stories |

## 6. Guardrails

| Id | Design | Code |
|---|---|---|
| C601 | [FGR-1](design/extending/guardrails.md#fgr-1) | None. The checks that exist run only in this repository |
| C602 | [FCD-1](design/rendering/composite-definitions.md#fcd-1), [FEL-5](design/extending/extension-levels.md#fel-5) | No composite has a strict mode. `XrmForm` comes closest and still takes a callback that supplies the FormXml and the record. The others take callbacks for what a declaration says |
| C603 | [FGR-3](design/extending/guardrails.md#fgr-3) | No report |

## 7. Current platform libraries

| Id | Design | Code |
|---|---|---|
| C701 | [FNP-15](design/structure/npm-package.md#fnp-15) | The peer dependency range ends at React 17 and at one minor npm package version of the design system. A hosted code app on React 18 installs it with an override |

## 8. Other channels

| Id | Design | Code |
|---|---|---|
| C801 | [FOC-1](design/channels/other-channels.md#foc-1) | Not exposed |
| C802 | [FOC-2](design/channels/other-channels.md#foc-2) | No documented scheme |

## 9. Declared composites

| Id | Design | Code |
|---|---|---|
| C901 | [FCD-3](design/rendering/composite-definitions.md#fcd-3) | The TypeScript types exist. No JSON schema is published |
| C902 | [FCD-7](design/rendering/composite-definitions.md#fcd-7), [carriers](design/rendering/composite-definitions.md#carriers) | JSON in the text parameters of a control (`IPcfBindingConfig`: views, entity metadata, translations), or code |
| C903 | [FCD-6](design/rendering/composite-definitions.md#fcd-6) | No export |
| C904 | [FDC-3](design/rendering/declarations.md#fdc-3) | The agent skill and the assistant in Storybook produce React code |
| C905 | [FUL-1](design/rendering/user-layers.md#ful-1) | State is kept in a state store, under a string that identifies it |
