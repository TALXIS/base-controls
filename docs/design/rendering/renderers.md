# Renderers

A renderer turns one kind of [declaration](declarations.md) into UI components: the shell from an app module, the form
composite from a form, a dataset control from a view. Every host of this repository uses the same renderers, so a
workload made only of declarations needs no code of its own.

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
| Form, as FormXml | Form composite, on a form page or in a dialog | Header, tabs, form columns, sections, form rows, cells and footer; events and script libraries; every kind of form |
| [Control binding](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-binding) in a form cell or a view | Control loader | The `classid` or the code component the declaration names selects the control; its parameters come from the declaration |
| View, as a saved query | Dataset control, on a view page or as a subgrid | Query and layout; quick find, lookup and associated views; personal views |
| Commands declared in metadata | Command bar | Buttons, flyouts and rules, on a form, a view, a subgrid and the app module |
| Dashboard | Dashboard page | |
| Chart | Chart control | |
| Theme | Theme service | |
| Labels | Labels | Every text a UI component draws, in the user's languages |

### Parsing belongs to the kernel

A renderer never reads XML. The
[metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider) gives it
each form, view and sitemap as the kernel parsed them. The kernel runs in the browser behind the metadata provider, and
its query library parses FetchXML and layouts
([kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md)).

The renderer maps what the kernel gives into the typed
[composite definition](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite-definition)
that its composite takes. Solution layers and [user layers](user-layers.md) are resolved before that, by the kernel.

## Rules

- <a id="frn-1"></a>FRN-1 DO render all of a workload from its metadata, with no code written for that workload:
  navigation from the sitemap, forms from FormXml, views from saved queries, commands from their declarations and the
  look from a theme
- <a id="frn-2"></a>FRN-2 DO treat a callback that hands a UI component what a declaration already says as a gap in the
  renderer. Each workload would otherwise write that callback again
- <a id="frn-3"></a>FRN-3 DO take forms, views and sitemaps from the metadata provider as the kernel parsed and resolved
  them, and never parse, validate or resolve them in the frontend's own code
  ([PR-11](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-11))
- <a id="frn-4"></a>FRN-4 DO resolve the control of each cell from the declaration: the code component the form names,
  else the standard control for the attribute type, or for the `classid` of a cell without an attribute (FR01)
- <a id="frn-5"></a>FRN-5 DO render a declaration the frontend doesn't support as a visible placeholder that names it,
  and report it
- <a id="frn-6"></a>FRN-6 DO keep one implementation of each renderer, with a second generation of a composite only
  during a migration and the older one not exported

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FR01 | A form cell holds a `<control>` XML element with the XML attributes `id` and `classid`, and `<parameters>` that configure the control, such as the views of a subgrid | Documentation: [FormXML of dashboards](https://learn.microsoft.com/power-apps/developer/model-driven-apps/understand-dashboards-dashboard-components-formxml#formxml-elements-supported-for-dashboards) |
| FR02 | A form binds a code component to an attribute for each client: web, phone or tablet. Each property of the code component gets a static value or an attribute | Documentation: [add code components to a column](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |
| FR03 | A client that doesn't support the code component shows the standard control instead. With "Hide Default Control" set, it shows neither | Documentation: [add code components to a column](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |

## Acceptance

- The support desk, made only of declarations, renders completely in the TALXIS host with no code of its own
- A form with a control the frontend doesn't support still opens, with the placeholder in that cell and every other cell
  rendered

## Related

- [Declarations](declarations.md): why the frontend renders declarations before code
- [Composite definitions](composite-definitions.md): what a renderer hands a composite
- [Pages and navigation](pages-and-navigation.md): the pages renderers fill
- [Host services](../hosting/host-services.md): the control loader and the metadata provider
- [Kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/loading-and-saving/metadata-snapshots.md):
  how the kernel reads metadata in the browser
