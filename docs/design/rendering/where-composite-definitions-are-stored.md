# Where composite definitions are stored

A carrier holds a
[composite definition](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite-definition),
the data that configures a
[composite](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite). Who changes the
composite definition decides its carrier.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), support engineers
see open tickets on a map and on a gantt:

| Composite definition | Who changes it | Carrier |
|---|---|---|
| The main form of tickets | Developers, through deployments | The form, a component instance of Dataverse |
| The switches of the grid in the subgrid of related tickets | Developers, through deployments | Parameters of the control binding |
| The map of open tickets: the attributes that hold a position, and the map service | Developers, through deployments | Parameters of the control binding |
| The gantt of tickets, which several pages show: its columns, and the attributes where a bar starts and ends | Developers, through deployments | A component instance of a configured component type |
| The gantt a support manager sets up for one project | The support manager, at runtime | Records of an entity |
| One support engineer's order of columns in "Active tickets" | That support engineer | A [user layer](user-layers.md) |

## How it works

| Carrier | Used when |
|---|---|
| A component instance of Dataverse | Dataverse declares the concept: a form as FormXml, a view as a saved query, navigation as a sitemap |
| Parameters of a control binding | The composite definition belongs to one place of use and ships with it (FC02) |
| A component instance of a [configured component type](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#configured-component-type) | Only deployments change it ([ACT-4](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/adding-a-component-type.md#act-4), [ACT-1](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/adding-a-component-type.md#act-1)) |
| Records of an entity | Users or administrators change it at runtime ([ACT-2](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/adding-a-component-type.md#act-2)) |
| A user layer | One person changes it for themselves |

A composite definition held as a component instance is one record of its entity. The data API serves it as a record, and
the metadata provider reads it as it reads a form. Its top solution layer wins as a whole. Parts that need
solution layers of their own are child records of their own
([kernel: subcomponents](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/subcomponents.md)).

Open: whether all composite definitions held as component instances share one configured component type, or each
composite has its own. Dataverse makes each solution-aware entity a component type of its own
([T09](https://github.com/TALXIS/metadata/blob/master/docs/design/configured-component-types/configured-component-types.md#how-dataverse-does-it)).

## Rules

- <a id="fcr-1"></a>FCR-1 DO ship each configured component type for composite definitions in a solution, with the JSON
  schemas the kernel checks its component instances against
- <a id="fcr-2"></a>FCR-2 DO NOT carry a composite definition as JSON text in a parameter of a control binding once it
  is shared or large. Nothing checks JSON in a string

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FC02 | A code component's manifest declares each property with its `of-type` and its `usage`: bound to an attribute, input or output | Documentation: [property](https://learn.microsoft.com/power-apps/developer/component-framework/manifest-schema-reference/property), [add code components to a column](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |

## Acceptance

- A gantt that a support manager sets up at runtime is a record and needs no deployment
- The map of open tickets joins the support desk as a control binding with its parameters, with no code
- The list "Active tickets" takes its query and layout from the saved query

## Related

- [Composite definitions](composite-definitions.md): what a composite definition is, and the carrier of each composite
- [User layers](user-layers.md): one person's changes to a composite definition
- [Tokens and themes](../design-system/tokens-and-themes.md): where a theme is carried
- [Kernel: adding a component type](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/adding-a-component-type.md):
  when a configured component type is allowed, and how the kernel checks its component instances
