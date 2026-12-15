# Composite definitions

A [composite definition](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite-definition)
is the data that configures a
[composite](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite), such as a form, a list,
a map or a task plan. Each composite publishes its JSON schema. Who changes a composite definition decides where it is
stored.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), support engineers
see open tickets on a map and plan escalations on a task plan:

| Composite definition | Who changes it | Carrier |
|---|---|---|
| The main form of tickets | Developers, through deployments | The form, a component instance of Dataverse |
| The switches of the grid in the subgrid of related tickets | Developers, through deployments | Parameters of the control binding |
| The map of open tickets: the attributes that hold a position, and the map service | Developers, through deployments | Parameters of the control binding |
| The escalation plan, a task plan the team ships | Developers, through deployments | A component instance of a configured component type |
| The task plan a support manager sets up for one project | The support manager, at runtime | Records of an entity |
| One support engineer's order of columns in "Active tickets" | That support engineer | A [user layer](user-layers.md) |

## How it works

### What reads a composite definition

The [strict mode](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#strict-mode) of a composite
takes a composite definition and nothing else. The same data serves every reader:

| Reader | What it gets from the composite definition |
|---|---|
| A person | The UI components the composite renders |
| An AI agent | What the screen holds and what it allows |
| A test | The names it addresses |

### From composition to composite definition

A concept starts as a composition in React. Once it has proved itself, it gets a composite definition with a JSON
schema, and workloads declare it from then on. Composition stays for what isn't data, in the
[free mode](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#free-mode)
([extension levels](../extending/extension-levels.md)).

### Carriers

| Carrier | Used when |
|---|---|
| A component instance of Dataverse | Dataverse declares the concept: a form as FormXml, a view as a saved query, navigation as a sitemap |
| Parameters of a control binding | The composite definition belongs to one place of use and ships with it (FC02) |
| A component instance of a [configured component type](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#configured-component-type) | Only deployments change it ([CT-17](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md#ct-17), [CT-11](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md#ct-11)) |
| Records of an entity | Users or administrators change it at runtime ([CT-12](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md#ct-12)) |
| A user layer | One person changes it for themselves |

A composite definition held as a component instance is one record of its entity. The data API serves it as a record,
and the metadata provider reads it as it reads a form. Its top solution layer wins as a whole. Parts that need
solution layers of their own are child records of their own
([kernel: component types](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md)).

Open: whether all composite definitions held as component instances share one configured component type, or each
composite has its own. Dataverse makes each solution-aware entity a component type of its own
([T09](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md#how-dataverse-does-it)).

### Composite definitions by composite

| Composite | Data in its composite definition | Carrier |
|---|---|---|
| Form | Tabs, form columns, sections, fields, events | The form, a component instance of Dataverse |
| List | Views with their dataset columns, grouping and data source; switches; modules with their parameters | The saved query for query and layout. The rest by who changes it |
| Grid | Switches, sizes, modules | Parameters of the control binding |
| Task plan with its chart | Its grid columns and settings | By who changes it |
| Map | The attributes that hold a position, the map service | Parameters of the control binding |
| Command bar | Commands and their rules | The commands as Dataverse declares them |

Open: each row, with the maintainer of the composite.

## Rules

- <a id="fcd-1"></a>FCD-1 DO give every composite a strict mode that takes a composite definition and its
  control binding and needs nothing else
- <a id="fcd-2"></a>FCD-2 DO start a concept that Dataverse doesn't declare as a composition, and give it a
  composite definition once the composition has proved itself
- <a id="fcd-3"></a>FCD-3 DO publish the JSON schema of every composite's composite definition, generated from its
  TypeScript types and shipped in the npm package
- <a id="fcd-4"></a>FCD-4 DO ship each configured component type for composite definitions in a solution, with the JSON
  schemas the kernel checks its component instances against
- <a id="fcd-5"></a>FCD-5 DO keep a composite definition free of code, naming each slot implementation, hook or module
  that ships as a control
- <a id="fcd-6"></a>FCD-6 DO keep composition and composite definition equivalent: each can be written as the other, as
  far as the composition uses only data
- <a id="fcd-7"></a>FCD-7 DO NOT carry a composite definition as JSON text in a parameter of a control binding once it
  is shared or large. Nothing checks JSON in a string

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FC02 | A code component's manifest declares each property with its `of-type` and its `usage`: bound to an attribute, input or output | Documentation: [property](https://learn.microsoft.com/power-apps/developer/component-framework/manifest-schema-reference/property), [add code components to a column](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |

## Acceptance

- A task plan that a support manager sets up at runtime is a record and needs no deployment
- The map of open tickets joins the support desk as a control binding with its parameters, with no code
- The list "Active tickets" takes its query and layout from the saved query
- A composite definition that names `sd_priorty`, an attribute that doesn't exist, fails the kernel's validation before
  anything renders
- A composition that uses only data, written out as a composite definition, renders the same

## Related

- [Declarations](declarations.md): why a concept gets a declaration at all
- [Renderers](renderers.md): how a composite gets its composite definition
- [User layers](user-layers.md): one person's changes to a composite definition
- [Extension levels](../extending/extension-levels.md): the strict mode and the free mode
- [Design system](../look/design-system.md): where a theme is carried
- [Kernel: component types](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/component-types.md):
  when a configured component type is allowed, how the kernel checks its component instances, and how their
  solution layers combine
