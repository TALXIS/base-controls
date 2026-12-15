# Extension levels

Extension levels are the six ways a workload gets a screen, from metadata to a
[code app](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#code-app). Each level costs more to
own than the one below it, so a screen uses the lowest level that meets its need.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), the screens of the
team use four levels:

| Part of a screen | Level | Why not a lower level |
|---|---|---|
| The main form of tickets and the view "Active tickets" | 1 Declared | |
| The tickets of an account on its main form, grouped by priority | 2 Configured: the frontend's grid on the subgrid, with its switch for grouping | Grouping needs a parameter of the control binding |
| A cell of that grid that counts down to the ticket's due time | 3 Extended: the grid with its cell replaced | The grid has no countdown cell |
| A board of tickets by status | 5 Control page | No declaration describes a board |

## How it works

### The levels

| Level | What is written | Where it is written | How the host finds it |
|---|---|---|---|
| 1 Declared | A form, a view, a sitemap, an app module, a command, a theme | Metadata | The data API, as records; the metadata API, for entities and attributes |
| 2 Configured | A standard control chosen for an attribute, a subgrid or a view, with its parameters | A [control binding](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-binding) in a form or a view | The control loader of the host services |
| 3 Extended | A standard composite changed through its [extension model](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#extension-model): its UI parts, hooks and modules | A control that wraps the composite | Registered as a control and bound as at level 2 |
| 4 Custom control | A new control bound to an attribute or a dataset | A control with a manifest | As at level 3 |
| 5 Control page | A control shown as a whole page, with or without the host's navigation and command bar | A control with a manifest | A page input |
| 6 Code app | A layout of its own, from the same UI components on the same host services | A code app | Its own entry point |

Levels 1 and 2 are metadata. Levels 3 to 5 are code shipped as a
[control](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control), and level 6 is code.

### Strict mode and free mode

Every [composite](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite) is used in one of
two modes. The [strict mode](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#strict-mode)
serves levels 1 and 2. The [free mode](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#free-mode)
serves code at levels 3 to 6.

| Mode | Takes | Gives up |
|---|---|---|
| Strict | A composite definition, its control binding and its switches | Access to the UI parts |
| Free | The [UI parts](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-part) of the composite, composed by the caller | Nothing; the caller owns the composition |

[Composite definitions](../rendering/composite-definitions.md) describes what the strict mode takes. The guidance for
agents in the npm package documents the extension model of each control.

### What a level costs

Code is quick to generate and costly to own. Whoever owns the workload tests, supports and upgrades every line of it.
Levels 3 to 6 exist so that nothing is impossible, not as the usual way to build a screen.

Every level runs on the same [host services](../hosting/host-services.md), a code app included. Code above level 2 still
gets navigation, data, metadata and the theme from its host.

## Rules

- <a id="fel-1"></a>FEL-1 DO use the lowest level that meets the requirement
- <a id="fel-2"></a>FEL-2 DO state in the code of each control above level 2, and of each code app, why a lower level
  doesn't serve. The lint rules of [guardrails](guardrails.md) check the statement
- <a id="fel-3"></a>FEL-3 DO move only the smallest part of a screen up a level: a cell before its section, a section
  before its tab, a tab before the page
- <a id="fel-4"></a>FEL-4 DO ship code at levels 3 to 5 as a control with a manifest. Every host, Unified Interface
  included, then loads it the same way, and the metadata says where it is used
- <a id="fel-5"></a>FEL-5 DO offer every composite a free mode beside its strict mode
- <a id="fel-6"></a>FEL-6 DO export the default implementation of each UI part of a composite. Replacing one UI part then
  doesn't mean copying the rest

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FE01 | A code component takes the place of the control of an attribute on a form, or of a view, a grid or a subgrid. The form or the view sets the properties that the manifest of the code component declares | Documentation: [add code components](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity), [dataset component](https://learn.microsoft.com/power-apps/developer/component-framework/tutorial-create-model-driven-app-dataset-component) |
| FE02 | A custom page is a canvas page in an app module. The sitemap, or `Xrm.Navigation.navigateTo` with `pageType` set to `custom`, opens it as a full page, a dialog or a pane | Documentation: [custom pages](https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-app-page-overview), [navigate to a custom page](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/navigate-to-custom-page-examples) |
| FE03 | `navigateTo` opens entity lists, entity records, dashboards, HTML web resources, custom pages and generative pages. None of its `pageType` values opens a code component as a page | Documentation: [navigateTo](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto) |
| FE04 | A Power Apps code app is written in code, with React or another framework, and hosted in Power Platform. It reaches data through the Power Apps client library for code apps. An app module shows it only in an iframe | Documentation: [code apps](https://learn.microsoft.com/power-apps/developer/code-apps/overview), [architecture](https://learn.microsoft.com/power-apps/developer/code-apps/architecture), [embedding](https://learn.microsoft.com/power-platform/architecture/reference-architectures/modernize-legacy-applications#components) |

## Acceptance

- The report of the support desk ([FGR-3](guardrails.md#fgr-3)) lists the parts of the example's screens with the levels
  that the example gives

## Related

- [Guardrails](guardrails.md): the lint rules that check code above level 2
- [Composite definitions](../rendering/composite-definitions.md): what the strict mode takes
- [Host services](../hosting/host-services.md): what every level gets from its host
- [Hosts](../hosting/hosts.md): where a control and a code app run
- [npm package](../structure/npm-package.md): the guidance for agents that ships with the controls
