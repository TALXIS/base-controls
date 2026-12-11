# Composite definitions

Controls made of other controls, such as a map or a calendar, each defined as a component instance of a configured
component type.

<!-- F232 -->
A composite definition is the data in a composite's API: its structure, its switches, the entities, attributes and
views it shows, and the names of the code it uses. It has a JSON schema. The strict mode of a composite takes a
composite definition and nothing else.

<!-- F240 -->
One composite definition serves a person, as rendered UI components; an agent, as the description of what the screen
holds and allows; a test, as the names it addresses; and a conversation.

## Example

## How it works

<!-- F042 -->
A concept starts as a composition. Once it has proved itself it gets a composite definition: the data in the API of its
composite, with a JSON schema. From then on workloads declare it, and composition stays for what is not data
([composite definitions](composite-definitions.md)).

<!-- F046 -->
Where the reference platform declares nothing, for a task plan, a map or the setup of a list, the frontend defines the
declaration, as a configured component type of the kernel's open meta model.

<!-- F233 -->
| Carrier | Used when | Example |
|---|---|---|
| A component instance of the reference platform | The reference platform declares the concept | A form as FormXml, a view as a saved query, navigation as a sitemap |
| Parameters of a control binding | The composite definition is small and belongs to one place of use | The switches of a grid on a subgrid |
| A component instance of a configured component type | The reference platform declares nothing for it, or the composite definition is shared, layered or large | A task plan, the views and modules of a list |

<!-- F241 -->
| Composite | Data in its API | Carrier to aim for |
|---|---|---|
| Form | Tabs, form columns, sections, fields, events | The form component instance of the reference platform |
| List | Views with their dataset columns, grouping and data source; switches; modules with their parameters | The saved query for query and layout; a component instance of a configured component type for the rest |
| Grid | Switches, sizes, modules | Parameters of the control binding |
| Task plan with its chart | Its grid columns and settings | A component instance of a configured component type |
| Map | The attributes that hold a position, the map service | Parameters of the control binding |
| Command bar | Commands and their rules | The commands as the reference platform declares them |
| Theme | Brand colors, regions | The theme component instance |
| Labels | Texts by language | Localized labels |

## Rules

<!-- F065 -->
- DO give every composite a declarative mode of entry: it takes a composite definition and its control binding and needs
  nothing else

<!-- F067 -->
- DO introduce as a composition first a concept that the reference platform does not declare. Once the composition has
  proved itself, give the concept a composite definition and declare it as a configured component type of the kernel's
  open meta model

<!-- F234 -->
- DO publish, for every composite, the JSON schema of its composite definition, generated from its TypeScript types
  and shipped with the npm package

<!-- F235 -->
- DO register each schema with the kernel as a configured component type. The kernel then reads the component instances
  of that configured component type, checks them against the schema and against the entities and attributes they name,
  merges their solution layers, and serves them as it does a form or a view: as records of their entity through the data
  API, projected from the effective metadata

<!-- F236 -->
- DO keep a composite definition free of code. It names a slot implementation, a hook or a module by a registered name,
  and the code behind the name ships as a control

<!-- F237 -->
- DO keep composition and composite definition equivalent. What the strict mode renders from a composite definition
  can be written as a composition in the free mode, and a composition that uses only data can be written out as a
  composite definition

<!-- F238 -->
- DO NOT carry a composite definition as text inside a parameter of a control binding once the composite definition is
  shared, layered or large. Nothing checks JSON in a string

## How Dataverse does it

## Acceptance

<!-- F445 -->
- a task plan, a map and a list with its views are added to a workload as component instances, with no code

<!-- F446 -->
- a composite definition that names an attribute that does not exist fails the kernel's validation before anything
  renders

<!-- F447 -->
- a composition that uses only data is written out as a composite definition and renders the same

## Related
