<!-- F501 -->
# Gaps

This document lists what the design asks for and the code does not do, by milestone of the [roadmap](roadmap.md).

<!-- F502 -->
This is the only document here that describes the code as it is. The code was read on the branch
`users/dominik.brych/grid-gantt` at `f87107d`, which becomes the next major npm package version, and on the TALXIS host
as deployed. Rows were checked by reading and searching the source code, not by running it.

<!-- F555 -->
## 1. One npm package that installs

<!-- F508 F509 F510 F511 F512 F513 F514 -->
| Id | Design | Code |
|---|---|---|
| C101 | A new project installs the published npm package | The data tier is a dependency on a file path inside the repository, which the packed npm package does not carry |
| C102 | The source code of every tier is in this repository | The data tier is a prebuilt archive under `vendor/`. `./data` re-exports it |
| C103 | Tests on every pull request | No unit or UI component tests. Checks exist for tiers, exports, documentation and a consumer build |
| C104 | One implementation of each composite among the exports | `Form` and `FormV2` are both exported. An older FetchXML data provider and newer strategies coexist. `legacy/` is exported |
| C105 | A small public API | The root entry point exports implementation classes beside UI components |
| C106 | What is on the default branch is what is published | The composites this document describes exist on one long-lived branch only |
| C107 | The word runtime names what a workload is deployed to. The object that holds the state of one control is its controller | The code and the guidance for agents name the controller `Runtime`, with `RuntimeHost` and `useRuntime` |

<!-- F555 -->
## 2. Rendering of declarations

<!-- F515 F516 F517 F518 F519 F520 F521 F522 F523 F524 -->
| Id | Design | Code |
|---|---|---|
| C201 | The control of a cell comes from the declaration | `XrmForm` picks the control by the attribute type. The class identifier is parsed and not used |
| C202 | A cell without an attribute is a control like any other | A subgrid, a quick view or a web resource shows a fixed bar |
| C203 | Header, footer, events, script libraries, form selection | Not drawn, not run |
| C204 | A view renders from a saved query | Views are handed in as objects by a callback. No composite takes a saved query |
| C205 | The command bar renders commands declared in metadata | `Ribbon` takes commands from a callback |
| C206 | Navigation from a sitemap; the app module | None in this repository |
| C207 | Dashboards and charts | None |
| C208 | An unsupported declaration shows as a placeholder that names it | Dropped or replaced by a generic bar |
| C209 | Every composite is bindable in the first-party host and delivered as a solution | Entry points exist for a field, a dataset and a form (`PcfFieldBindingEntry`, `PcfDatasetBindingEntry`, `PcfXrmFormEntry`). The form entry point needs a script of the workload to supply the FormXml, the attributes and the entity metadata, and a callback to save. The controls built on the entry points are packaged outside this repository |
| C210 | For a workload, a report lists which pieces of its screens the first-party host still draws | No report |

<!-- F555 -->
## 3. Host services and shell

<!-- F525 F526 F527 F528 F529 F530 F531 F532 -->
| Id | Design | Code |
|---|---|---|
| C301 | The client API and the context of the code component contract are implemented in this repository, over a transport | The shapes exist (`createXrm`, `createPcfContext`). Web API, entity metadata and navigation calls throw "not implemented" |
| C302 | Shell and pages are in this repository | They are in the TALXIS host, tied to its addresses, its sign-in and its globals |
| C303 | Control loader and script loader are in this repository | In the TALXIS host. In this repository a nested control can be loaded by manifest for the attribute type of a field only |
| C304 | No UI component reads a global or tests for a host | `window.Xrm` is read directly in about fifteen places. The data tier tests for one particular host |
| C305 | An in-memory data provider evaluates queries, and an in-memory metadata provider answers metadata requests | The in-memory data provider applies one level of filter conditions. There is no FetchXML evaluator and no in-memory Xrm; consumers wrote their own |
| C306 | A call the host does not implement fails by name | Several return nothing |
| C307 | A prototype tool contains no renderer | One prototype tool carries its own shell, pages, in-memory Xrm and solution reader |
| C308 | A hosted code app mounts the host services of this repository | The starter for a hosted code app writes its own slice of the context of the code component contract, and reads data through generated services outside the host services |

<!-- F555 -->
## 4. Any back end

<!-- F533 F534 F535 F536 F537 -->
| Id | Design | Code |
|---|---|---|
| C401 | Metadata comes through one metadata provider over the data API and the metadata API of the reference platform | Two metadata providers: one over the client API of the first-party host, one over a composed service of the TALXIS host. Neither uses the metadata API directly |
| C402 | The transport can be replaced | One seam exists in the newer strategies (`IDataverseTransport`); the rest calls `Xrm.WebApi` or `context.webAPI` directly |
| C403 | A running screen follows changes of metadata | No mechanism |
| C404 | The wire shapes of the reference platform stay inside its data providers and metadata provider, and the shapes of the client API inside its implementation | Records travel in the Web API's shape with its annotations (`IRawRecord`), entity metadata in the Xrm shape, views as FetchXML text. Composites read the context of the code component contract directly |
| C405 | The context of the code component contract is built from host services this repository owns | The context of the code component contract is the interface of the host services; no interface lies beneath it |

<!-- F555 -->
## 5. One look

<!-- F538 F539 F540 F541 F542 F543 -->
| Id | Design | Code |
|---|---|---|
| C501 | Every drawn value is a token | Styles are written per UI component against a theme object. No tokens |
| C502 | A theme sets brand, logo, navigation layout, density and width | The theme builder takes three colors. The TALXIS host has a theme of its own with more settings, outside this repository |
| C503 | A UI component works in any region and in a dark theme | The TALXIS host fixes its regions to white |
| C504 | A change of theme applies completely to a mounted screen | Partly applied in the grid |
| C505 | One generation of the design system in a page | Two are loaded side by side in the TALXIS host |
| C506 | The look is verified by comparing rendered Storybook stories | Not done |

<!-- F555 -->
## 6. Guardrails

<!-- F544 F545 F546 -->
| Id | Design | Code |
|---|---|---|
| C601 | Lint rules ship with the npm package | None. The checks that exist run only in this repository |
| C602 | Every composite has a strict mode | None has one yet. `XrmForm` comes closest and still takes a callback that supplies the FormXml and the record. The others take callbacks for what a declaration says |
| C603 | The level of every screen of a workload can be listed | No report |

<!-- F555 -->
## 7. Current platform libraries

<!-- F547 -->
| Id | Design | Code |
|---|---|---|
| C701 | Installs beside a current React | The peer dependency range ends at React 17 and at one minor npm package version of the design system. A hosted code app on React 18 installs it with an override |

<!-- F555 -->
## 8. Other channels

<!-- F548 F549 -->
| Id | Design | Code |
|---|---|---|
| C801 | The structure of a page is available as data | Not exposed |
| C802 | Fields, commands, tabs and views carry stable automation names from the metadata | No documented scheme |

<!-- F555 -->
## 9. Declared composites

<!-- F550 F551 F552 F553 F554 -->
| Id | Design | Code |
|---|---|---|
| C901 | Every composite publishes the JSON schema of its composite definition | The TypeScript types exist. No JSON schema is published |
| C902 | A composite definition the reference platform has no component type for is a component instance of a configured component type | It is JSON in the text parameters of a control (`IPcfBindingConfig`: views, entity metadata, translations), or it is code |
| C903 | A composition that uses only data can be written out as a composite definition | No export |
| C904 | An agent that changes a screen produces a declaration | The agent skill and the assistant in Storybook produce React code |
| C905 | A change for one person is a user layer | State is kept in a state store, under a string that identifies it |
