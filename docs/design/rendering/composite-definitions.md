# Composite definitions

A [composite definition](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite-definition)
is the data that configures a
[composite](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#composite), such as a form, a list,
a map or a gantt. Each composite publishes its JSON schema. Who changes a composite definition decides
[where it is stored](where-composite-definitions-are-stored.md).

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

### Composite definitions by composite

| Composite | Data in its composite definition | Carrier |
|---|---|---|
| Form | Tabs, form columns, sections, fields, events | The form, a component instance of Dataverse |
| List | Views with their dataset columns, grouping and data source; switches; modules with their parameters | The saved query for query and layout. The rest by who changes it |
| Grid | Switches, sizes, modules | Parameters of the control binding |
| Gantt with its grid | Its grid columns and settings, such as the attributes where a bar starts and ends | By who changes it |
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
- <a id="fcd-5"></a>FCD-5 DO keep a composite definition free of code, naming each slot implementation, hook or module
  that ships as a control
- <a id="fcd-6"></a>FCD-6 DO keep composition and composite definition equivalent: each can be written as the other, as
  far as the composition uses only data

## Acceptance

- A composite definition that names `sd_priorty`, an attribute that doesn't exist, fails the kernel's validation before
  anything renders
- A composition that uses only data, written out as a composite definition, renders the same

## Related

- [Where composite definitions are stored](where-composite-definitions-are-stored.md): where a composite definition is
  stored
- [Declarations](declarations.md): why a concept gets a declaration at all
- [Renderers](renderers.md): how a composite gets its composite definition
- [Extension levels](../extending/extension-levels.md): the strict mode and the free mode
