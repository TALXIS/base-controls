# Composite definitions

A [composite definition](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite-definition)
is the data that configures a
[composite](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite), such as a form, a list,
a map or a task plan. Each composite publishes its JSON schema. Who changes a composite definition decides where it is
stored.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), support agents see
open tickets on a map and plan escalations on a task plan:

| Composite definition | Who changes it | Carrier |
|---|---|---|
| The main form of tickets | Developers, through deployments | The form, a component instance of Dataverse |
| The switches of the grid in the subgrid of related tickets | Developers, through deployments | Parameters of the control binding |
| The map of open tickets: the attributes that hold a position, and the map service | Developers, through deployments | A component instance of a configured component type |
| The escalation plan, a task plan the team ships | Developers, through deployments | A component instance of a configured component type |
| The task plan a support manager sets up for one project | The support manager, at runtime | Records of an entity |
| One support agent's column widths in "Active tickets" | That support agent | A [user layer](user-layers.md) |

## How it works

### What reads a composite definition

The [strict mode](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#strict-mode) of a composite
takes a composite definition and nothing else. The same data serves every reader:

| Reader | What it gets from the composite definition |
|---|---|
| A person | The UI components the composite renders |
| An agent | What the screen holds and what it allows |
| A test | The names it addresses |

### From composition to composite definition

A concept starts as a composition in React. Once it has proved itself, it gets a composite definition with a JSON
schema, and workloads declare it from then on. Composition stays for what isn't data, in the
[free mode](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#free-mode)
([extension levels](../extending/extension-levels.md)).

### Carriers

Where Dataverse declares the concept, its own component instance carries the composite definition. Where it declares
nothing, as for a task plan, a map or the setup of a list, the frontend defines the composite definition and picks one
of the other carriers.

| Carrier | Used when | Example |
|---|---|---|
| A component instance of Dataverse | Dataverse declares the concept | A form as FormXml, a view as a saved query, navigation as a sitemap |
| Parameters of a control binding | The composite definition is small and belongs to one place of use | The switches of a grid on a subgrid |
| A component instance of a [configured component type](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#configured-component-type) | Developers change it, only through deployments, and it is shared or large | The escalation plan the support desk ships |
| Records of an entity | Users or administrators change it at runtime | The task plan a support manager sets up |
| A user layer | One person changes it for themselves | One support agent's column widths |

The test between the middle two is the kernel's: only what developers change only through deployments may be a
component instance of a configured component type
([CT-11](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md#ct-11) to
[CT-17](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md#ct-17)). Records that
every environment needs move with a
[data package](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-package). The same test
holds beyond composites: a theme that administrators change is records, as Dataverse's themes are (FC01).

The kernel checks a composite definition held as a component instance, and merges its solution layers. The data API
serves it as a record of its entity, and the metadata provider reads it as it reads a form.

Open: whether all composite definitions held as component instances share one configured component type, or each
composite has its own.

### Composite definitions by composite

| Composite | Data in its composite definition | Carrier |
|---|---|---|
| Form | Tabs, form columns, sections, fields, events | The form, a component instance of Dataverse |
| List | Views with their dataset columns, grouping and data source; switches; modules with their parameters | The saved query for query and layout. The rest by who changes it |
| Grid | Switches, sizes, modules | Parameters of the control binding |
| Task plan with its chart | Its grid columns and settings | By who changes it |
| Map | The attributes that hold a position, the map service | A component instance of a configured component type |
| Command bar | Commands and their rules | The commands as Dataverse declares them |

## Rules

- <a id="fcd-1"></a>FCD-1 DO give every composite a strict mode that takes a composite definition and its
  control binding and needs nothing else
- <a id="fcd-2"></a>FCD-2 DO start a concept that Dataverse doesn't declare as a composition, and give it a
  composite definition only once the composition has proved itself
- <a id="fcd-3"></a>FCD-3 DO publish the JSON schema of every composite's composite definition, generated from its
  TypeScript types and shipped in the npm package
- <a id="fcd-4"></a>FCD-4 DO ship each configured component type for composite definitions in a solution, with the JSON
  schemas the kernel checks its component instances against
- <a id="fcd-5"></a>FCD-5 DO keep a composite definition free of code: it names a slot implementation, a hook or a
  module by its registered name, and that code ships as a control
- <a id="fcd-6"></a>FCD-6 DO keep composition and composite definition equivalent, so that what the strict mode renders
  can be written as a composition, and a composition that uses only data can be written out as a composite definition
- <a id="fcd-7"></a>FCD-7 DO NOT carry a composite definition as JSON text in a parameter of a control binding once it
  is shared or large. Nothing checks JSON in a string

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FC01 | A theme is a record of the organization-owned entity `theme`. Solutions don't include themes; the Configuration Migration tool moves them between environments | Documentation: [organization theme](https://learn.microsoft.com/power-apps/developer/model-driven-apps/query-and-edit-an-organization-theme#exporting-and-importing-themes), [theme](https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/theme) |
| FC02 | A code component's manifest declares each property with its `of-type` and its `usage`: bound to an attribute, input or output. A form gives each property a static value or an attribute | Documentation: [property](https://learn.microsoft.com/power-apps/developer/component-framework/manifest-schema-reference/property), [add code components to a column](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |

## Acceptance

- The escalation plan joins the support desk as a component instance, with no code. A task plan that a support manager
  sets up at runtime is a record and needs no deployment
- A composite definition that names `sd_priorty`, an attribute that doesn't exist, fails the kernel's validation before
  anything renders
- A composition that uses only data, written out as a composite definition, renders the same

## Related

- [Declarations](declarations.md): why a concept gets a declaration at all
- [Renderers](renderers.md): how a composite gets its composite definition
- [User layers](user-layers.md): one person's changes to a composite definition
- [Extension levels](../extending/extension-levels.md): the strict mode and the free mode
- [Kernel: component types](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md):
  when a configured component type is allowed, and how the kernel checks its component instances
