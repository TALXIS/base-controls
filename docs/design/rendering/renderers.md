# Renderers

A renderer turns one kind of [declaration](declarations.md) into UI components, such as the form composite from a form
or a dataset control from a view. Every host of this repository uses the same renderers, so a workload made only of
declarations needs no code of its own.

## Example

The [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example) opens in the TALXIS
host. Nobody wrote code for it:

| Declaration | Rendered as |
|---|---|
| The app module "Support desk" and its sitemap | The shell, with the subarea "Tickets" in the navigation |
| The view "Active tickets" | The dataset control on a view page |
| The main form of tickets | The form composite on a form page |
| The cell of `sd_priority`, which names no code component | The standard control for an option set attribute |
| A cell whose control the frontend doesn't support | A placeholder that names the control |

## How it works

### Declarations and their renderers

| Declaration | Renderer | What it covers |
|---|---|---|
| App module | Shell | Which sitemap, which component instances, which theme |
| Sitemap | Navigation | Areas, groups and subareas; each subarea is a [page input](pages-and-navigation.md) |
| Form, as FormXml | Form composite, on a form page or in a dialog | Header, tabs, form columns, sections, form rows, cells and footer; events and script libraries; every kind of form, dialog forms too (FR13), and the choice among the forms of an entity (FR06) |
| [Control binding](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-binding) in a form cell or a view | Control loader | The `classid` or the code component the declaration names selects the control; its parameters come from the declaration |
| View, as a saved query, or as a user query for a personal view | Dataset control, on a view page or as a subgrid | Query, layout and the view selector (FR07, FR08, FR14); quick find, lookup and associated views (FR04, FR10 to FR12) |
| Commands declared in metadata | Command bar | Buttons, flyouts and rules, at the main grid, the main form, a subgrid and an associated view (FR05) |
| Dashboard | Dashboard page | |
| Chart | Chart control | |
| Theme | Theme service | |
| Labels | Labels | Every text a UI component draws, in the user's languages |

### What a renderer gets

A renderer never reads XML. The
[metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider) gives it
each form, view and sitemap as the kernel parsed and resolved them, solution layers and [user layers](user-layers.md)
included. Where that happens in the browser, the kernel runs behind the metadata provider
([FMP-2](../data/metadata-provider.md#fmp-2)). The renderer maps the result into the typed
[composite definition](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite-definition)
that its composite takes.

## Rules

- <a id="frn-1"></a>FRN-1 DO render a whole workload from its metadata, with no code written for it
- <a id="frn-2"></a>FRN-2 DO treat a callback that hands a UI component what a declaration already says as a gap in the
  renderer. Each workload would otherwise write that callback again
- <a id="frn-3"></a>FRN-3 DO take forms, views and sitemaps as the kernel parsed and resolved them
  ([PR-11](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-11))
- <a id="frn-4"></a>FRN-4 DO resolve a cell's control to the code component the form names, else to the standard control
  for its attribute type (FR01, FR02). A cell without an attribute, such as a subgrid, a quick view or a web resource,
  resolves by its `classid`
- <a id="frn-5"></a>FRN-5 DO render a declaration the frontend doesn't support as a visible placeholder that names it,
  and report it
- <a id="frn-6"></a>FRN-6 DO keep one implementation of each renderer, and a second generation of a composite only
  during a migration, not exported
- <a id="frn-7"></a>FRN-7 DO choose the form of a record as Unified Interface does (FR06)

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FR01 | A form cell holds a `<control>` XML element with the XML attributes `id` and `classid`, and `<parameters>` that configure the control, such as the views of a subgrid | Documentation: [FormXML of dashboards](https://learn.microsoft.com/power-apps/developer/model-driven-apps/understand-dashboards-dashboard-components-formxml#formxml-elements-supported-for-dashboards), [Form XML schema](https://learn.microsoft.com/power-apps/developer/model-driven-apps/form-xml-schema) |
| FR02 | A form binds a code component to an attribute for each client: web, phone or tablet. Each property of the code component gets a static value or an attribute | Documentation: [add code components to a column](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |
| FR03 | A client that doesn't support the code component shows the standard control instead. With "Hide Default Control" set, it shows neither | Documentation: [add code components to a column](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |
| FR04 | Views the organization owns are saved queries of kinds such as public, quick find, advanced find, associated and lookup. Personal views are user queries, owned by a user or a team and shareable | Documentation: [understand views](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-edit-views), [open views with a URL](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url#query-string-parameters-for-the-mainaspx-page) |
| FR05 | A modern command belongs to one location: main grid, main form, subgrid view or associated view. Its scope is one app module, one entity in every app module, or every entity. The first five commands of the main grid also show as quick actions. Other locations use classic ribbon commands | Documentation: [command bar locations](https://learn.microsoft.com/power-apps/maker/model-driven-apps/command-designer-overview#command-bar-locations), [scopes](https://learn.microsoft.com/power-apps/maker/model-driven-apps/commanding-scopes) |
| FR06 | The first form shown for a record is the one whose id the call or the address gives, else the one the user last chose in the form selector, else the first in the form order. Only a form that the user's security roles allow and the app module contains is shown. With none, the fallback form is shown (kernel [E02](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md#how-dataverse-does-it)) | Documentation: [default form](https://learn.microsoft.com/power-apps/developer/model-driven-apps/troubleshoot-forms#why-an-expected-default-form-isnt-shown-by-default), [form settings](https://learn.microsoft.com/power-apps/maker/model-driven-apps/control-access-forms) |
| FR07 | A grid queries only the attributes in the FetchXML of its view. A column of the layout whose attribute the FetchXML lacks shows no values | Documentation: [columns without data](https://learn.microsoft.com/troubleshoot/power-platform/power-apps/create-and-use-apps/columns-not-contain-data) |
| FR08 | The view selector leaves out a saved query whose `queryapi` holds a value. An associated grid that uses such a view shows no records | Observed |
| FR09 | The grid of activities lists only the activity entities that the app module contains | Observed |
| FR10 | Search typed into a lookup, and quick find, match the find columns of the entity's quick find view | Documentation: [kinds of views](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-edit-views#views-within-model-driven-apps) |
| FR11 | Grid search filters the current view by keyword and keeps its columns. Once an administrator turns on quick find for grids, it filters the quick find view instead and shows that view's columns | Documentation: [grid search](https://learn.microsoft.com/power-apps/user/grid-filters#grid-search), [quick find on grids](https://learn.microsoft.com/troubleshoot/power-platform/power-apps/create-and-use-apps/quick-find-not-produce-correct-results) |
| FR12 | A grid that shows its own quick find box hides the search command of the command bar above it | Observed |
| FR13 | A dialog form (`systemform` with `type` 8) is drawn by the form engine. Each tab is one screen with a header and a footer of its own, in one column. Its controls are bound to no entity, and the Client API works without one | Documentation: [systemform reference](https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/systemform). Observed: how it is drawn |
| FR14 | In an editable grid, a cell is read-only where Dataverse can't edit the attribute type, such as a calculated attribute, where the user may not update the attribute, or where a script locks the cell | Documentation: [cells that can't be edited](https://learn.microsoft.com/troubleshoot/power-platform/power-apps/create-and-use-apps/cannot-edit-data-in-the-grid-in-editing-mode) |

## Acceptance

- A form with a control the frontend doesn't support still opens, with the placeholder in that cell and every other cell
  rendered
- A support engineer whose security roles are given none of the main forms of tickets sees the fallback form of tickets

## Related

- [Declarations](declarations.md): why the frontend renders declarations before code
- [Composite definitions](composite-definitions.md): what a renderer hands a composite
- [Pages and navigation](pages-and-navigation.md): the pages renderers fill
- [Metadata provider](../data/metadata-provider.md): the kernel in the browser, behind the metadata provider
- [Host services](../hosts/host-services.md): the control loader and the metadata provider
- [Kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/formats/metadata-snapshots.md):
  how the kernel reads metadata in the browser
