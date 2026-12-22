# Gaps

Gaps are what the design asks for and the code doesn't do, by milestone of the [roadmap](roadmap.md). The design
documents carry no status, so this is the one document that describes the code as it is.

Each row links the rule it misses, or a row under "How Dataverse does it" in a topic, and doesn't repeat it. The Code
column says what the code does instead. The kernel's
[Design, gaps and roadmap](https://github.com/TALXIS/metadata/blob/master/docs/contributing/design-gaps-and-roadmap.md#gap-rows)
gives the rules for this file.

The code was read, not run, on the branch `users/dominik.brych/grid-gantt` at `f87107d` and on the TALXIS host as
deployed. That branch becomes the next major npm package version.

## 1. One npm package that installs

| Id | Design | Code |
|---|---|---|
| GF102 | [FTR-3](design/structure/tiers.md#ftr-3) | The data tier is the npm package `@talxis/client-libraries`, pinned at 1.2612.1 and built in TALXIS/client-libraries. `./data` re-exports it. Checked on `master` at `7d6f978b` |
| GF103 | [FTS-1](design/structure/testing.md#fts-1): unit tests | No unit tests. Checks exist for tiers, exports, documents and a consumer build |
| GF104 | [FRN-6](design/rendering/renderers.md#frn-6), [FEP-5](design/structure/entry-points.md#fep-5) | `Form` and `FormV2` are both exported. An older FetchXML data provider and newer strategies coexist. `legacy/` is exported |
| GF105 | [FEP-3](design/structure/entry-points.md#fep-3), [FEP-4](design/structure/entry-points.md#fep-4) | The root entry point exports implementation classes beside UI components |
| GF107 | The [controller](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#controller) named as the glossary gives it ([TRM-4](https://github.com/TALXIS/metadata/blob/master/docs/contributing/using-glossary-terms.md#trm-4)) | The code and the guidance for agents name the controller `Runtime`, with `RuntimeHost` and `useRuntime` |
| GF108 | [FNP-5](design/structure/npm-package.md#fnp-5) | `package.json` says "MIT"; `LICENSE.md` holds a TALXIS license of its own. Checked on `master` at `7d6f978b` and in the published package version 2.2612.4 |

## 2. Rendering of declarations

| Id | Design | Code |
|---|---|---|
| GF201 | [FRN-4](design/rendering/renderers.md#frn-4) | `XrmForm` picks the control by the attribute type. The `classid` is parsed and not used |
| GF202 | [FRN-4](design/rendering/renderers.md#frn-4): a cell without an attribute | A subgrid, a quick view or a web resource shows a fixed bar |
| GF203 | [FRN-1](design/rendering/renderers.md#frn-1): header, footer, events, script libraries; [FRN-7](design/rendering/renderers.md#frn-7): form selection | Not drawn, not run |
| GF204 | [FRN-1](design/rendering/renderers.md#frn-1): views from saved queries | Views are handed in as objects by a callback. No composite takes a saved query |
| GF205 | [FRN-1](design/rendering/renderers.md#frn-1): commands | `Ribbon` takes commands from a callback |
| GF206 | [FRN-1](design/rendering/renderers.md#frn-1): navigation from the sitemap, the shell from the app module | None in this repository |
| GF207 | [FRN-1](design/rendering/renderers.md#frn-1): dashboards and charts | None |
| GF208 | [FRN-5](design/rendering/renderers.md#frn-5) | Dropped or replaced by a generic bar |
| GF209 | [FUI-1](design/hosts/unified-interface.md#fui-1), [FUI-7](design/hosts/unified-interface.md#fui-7), [FUI-10](design/hosts/unified-interface.md#fui-10) | Entry points exist for a field, a dataset and a form (`PcfFieldBindingEntry`, `PcfDatasetBindingEntry`, `PcfXrmFormEntry`). The form entry point needs a script of the workload to supply the FormXml, the attributes and the entity metadata, and a callback to save. The controls on the entry points are packaged outside this repository |
| GF210 | [FUI-9](design/hosts/unified-interface.md#fui-9) | No report |
| GF211 | [FRN-3](design/rendering/renderers.md#frn-3), [FCX-1](design/hosts/code-component-context-and-client-api.md#fcx-1) | The lookup field control parses the FetchXML of its lookup view with `DOMParser` and `FetchXmlBuilder` to add the search text (`useFetchXml`). Checked on `master` at `5580759` |

## 3. Host services and shell

| Id | Design | Code |
|---|---|---|
| GF301 | [FHS-4](design/hosts/host-services.md#fhs-4), [FCX-3](design/hosts/code-component-context-and-client-api.md#fcx-3) | The shapes exist (`createXrm`, `createPcfContext`). Web API, entity metadata and navigation calls throw "not implemented" |
| GF302 | [FPR-1](design/principles.md#fpr-1), [FHO-3](design/hosts/hosts.md#fho-3) | Shell and pages are in the TALXIS host, tied to its addresses, its sign-in and its global variables |
| GF303 | [FHS-3](design/hosts/host-services.md#fhs-3): the control loader and the script loader | In the TALXIS host. In this repository a nested control can be loaded by manifest for the attribute type of a field only |
| GF304 | [FHS-2](design/hosts/host-services.md#fhs-2) | `window.Xrm` is read directly in about fifteen places. The data tier tests for one particular host |
| GF305 | [FDP-5](design/data/data-providers.md#fdp-5) | The in-memory data provider applies one level of filter conditions. There is no in-memory Xrm; consumers wrote their own |
| GF306 | [FCX-4](design/hosts/code-component-context-and-client-api.md#fcx-4) | Several calls return nothing |
| GF307 | [FPR-1](design/principles.md#fpr-1), [FDP-6](design/data/data-providers.md#fdp-6) | No shell, pages or local host to use (GF302), so prototype tools carry their own, with an in-memory Xrm and a solution reader |
| GF308 | [FCA-2](design/hosts/power-apps-code-apps.md#fca-2) | The starter for a hosted code app writes its own slice of the context of the code component contract, and reads data through generated services outside the host services |
| GF309 | [FTS-1](design/structure/testing.md#fts-1): UI component tests | None |
| GF310 | [FCX-3](design/hosts/code-component-context-and-client-api.md#fcx-3): settings as [FS05](design/hosts/code-component-context-and-client-api.md#how-dataverse-does-it) resolves them | No `getCurrentAppSetting`. Checked on `master` at `5580759` |
| GF311 | [FRL-1](design/hosts/reloading-a-changed-control.md#frl-1) to [FRL-3](design/hosts/reloading-a-changed-control.md#frl-3) | None in this repository. The control loader and the script loader are in the TALXIS host (GF303), which was not checked for these |
| GF312 | [FHS-15](design/hosts/host-services.md#fhs-15) | None. Checked on `master` at `7d6f978b` |

## 4. Any back end

| Id | Design | Code |
|---|---|---|
| GF401 | [FMP-1](design/data/metadata-provider.md#fmp-1) | Two metadata providers: one over the Client API of Unified Interface, one over a composed service of the TALXIS host. Neither uses the metadata API directly |
| GF402 | [FHS-4](design/hosts/host-services.md#fhs-4) | One seam exists in the newer strategies (`IDataverseTransport`); the rest calls `Xrm.WebApi` or `context.webAPI` directly |
| GF403 | [FFM-1](design/data/following-metadata-changes.md#ffm-1) | No mechanism |
| GF404 | [FCX-1](design/hosts/code-component-context-and-client-api.md#fcx-1), [FDP-1](design/data/data-providers.md#fdp-1) | Records travel in the Web API's shape with its annotations (`IRawRecord`), entity metadata in the Xrm shape, views as FetchXML text. Composites read the context of the code component contract directly |
| GF405 | [FCX-2](design/hosts/code-component-context-and-client-api.md#fcx-2) | The context of the code component contract is the interface of the host services; no interface lies beneath it |
| GF406 | [FMP-3](design/data/metadata-provider.md#fmp-3) | No kernel runs in the browser. Checked on `master` at `5580759` |
| GF407 | [FRC-1](design/data/resolution-context.md#frc-1) | `UserSettings` in `src/utils/adapters/xrm` gives no user id and no security roles. Checked on `master` at `5580759` |

## 5. One look

| Id | Design | Code |
|---|---|---|
| GF501 | [FDS-1](design/design-system/tokens-and-themes.md#fds-1) | Styles are written per UI component against a theme object. No tokens |
| GF502 | [FDS-2](design/design-system/tokens-and-themes.md#fds-2) | The theme builder takes three colors. The TALXIS host has a theme of its own with more settings, outside this repository |
| GF503 | [FAL-1](design/design-system/accessibility-and-languages.md#fal-1) | The TALXIS host fixes its regions to white |
| GF504 | [FDS-7](design/design-system/tokens-and-themes.md#fds-7) | Partly applied in the grid |
| GF505 | [FFG-1](design/design-system/fluent-ui-generations.md#ffg-1) | Two are loaded side by side in the TALXIS host |
| GF506 | [FTS-2](design/structure/testing.md#fts-2) | No comparison of rendered stories |

## 6. Guardrails

| Id | Design | Code |
|---|---|---|
| GF601 | [FGR-1](design/extending/lint-rules.md#fgr-1) | None. The checks that exist run only in this repository |
| GF602 | [FCD-1](design/rendering/composite-definitions.md#fcd-1), [FEL-5](design/extending/extension-levels.md#fel-5) | No composite has a strict mode. `XrmForm` comes closest and still takes a callback that supplies the FormXml and the record. The others take callbacks for what a declaration says |
| GF603 | [FGR-3](design/extending/lint-rules.md#fgr-3) | No report |

## 7. Current platform libraries

| Id | Design | Code |
|---|---|---|
| GF701 | [FNP-14](design/structure/npm-package.md#fnp-14) | The peer dependency range ends at React 17, and at package version 8.121.5 of the design system. Checked in the published package version 2.2612.4. A code app on React 18 or 19 installs it with an override; Microsoft's template for code apps uses React 19 |

## 8. Other channels

| Id | Design | Code |
|---|---|---|
| GF801 | [FOC-1](design/rendering/screens-for-ai-agents-and-tests.md#foc-1) | Not exposed |
| GF802 | [FOC-2](design/rendering/screens-for-ai-agents-and-tests.md#foc-2) | No documented scheme |

## 9. Declared composites

| Id | Design | Code |
|---|---|---|
| GF901 | [FCD-3](design/rendering/composite-definitions.md#fcd-3) | The TypeScript types exist. No JSON schema is published |
| GF902 | [FCR-2](design/rendering/where-composite-definitions-are-stored.md#fcr-2), [carriers](design/rendering/where-composite-definitions-are-stored.md#how-it-works) | JSON in the text parameters of a control (`IPcfBindingConfig`: views, entity metadata, translations), or code |
| GF903 | [FCD-6](design/rendering/composite-definitions.md#fcd-6) | No export |
| GF904 | [FDC-3](design/rendering/declarations.md#fdc-3) | The agent skill and the assistant in Storybook produce React code |
| GF905 | [FUL-1](design/rendering/user-layers.md#ful-1) | State is kept in a state store, under a string that identifies it |
