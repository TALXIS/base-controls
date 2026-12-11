# Extension levels

The ways code extends the UI, from configuration to a new control, and which way to try first.

<!-- F091 -->
There are six ways to build a screen.

## Example

## How it works

<!-- F092 -->
| Level | What is written | Made of |
|---|---|---|
| 1 Declared | A form, a view, a sitemap, an app module, a command, a theme | Metadata |
| 2 Configured | A standard control chosen for an attribute, a subgrid or a view, with parameters | Metadata |
| 3 Extended | A standard control changed through its own extension model: slots, hooks, modules | Code, shipped as a control |
| 4 Custom control | A new control bound to an attribute or a dataset | Code, shipped as a control |
| 5 Control page | A control as a whole page, with or without the navigation and command bar of the host | Code, shipped as a control |
| 6 Code app | A layout of its own, built from the same UI components on the same host services | Code |

<!-- F249 -->
| Level | Where the change is written | How the host finds it |
|---|---|---|
| 1 Declared | A component instance | The data API, as a record of its entity; the metadata API for entities and attributes |
| 2 Configured | A control binding with parameters, in a form or a view | The control loader |
| 3 Extended | A control that wraps a standard composite and uses its slots, hooks and modules | Registered as a control; bound at level 2 |
| 4 Custom control | A control with a manifest | The same as level 3 |
| 5 Control page | A control opened as a page | A page input |
| 6 Code app | A code app that mounts the host services and composes UI components | Its own entry point |

## Rules

<!-- F093 -->
- DO use the lowest level that meets the requirement, and state the reason for each level above the second in the
  pull request

<!-- F094 -->
- DO keep to principle 3 at every level. Code at level 6 still gets navigation, data and the theme from the host

<!-- F095 -->
- DO make a move one level up small: a cell moves up before a section, a section before a tab, a tab before a page

<!-- F096 -->
- DO NOT skip levels because code is quick to generate. The cost is in owning it

<!-- F097 -->
- DO resist levels 3 to 6 when you are the party answerable for the workload. They exist so that nothing is impossible,
  and they are the exception

<!-- F127 -->
- DO offer each composite in more than one mode: a strict mode, which takes a composite definition and switches for
  features, and a free mode, which exposes the UI components the composite is made of. Guidance and tooling for agents
  point at the strict mode

<!-- F250 -->
- DO ship code at levels 3 to 5 as a control with a manifest, so that every host, the first-party one included, loads
  it the same way and the metadata says where it is used

<!-- F251 -->
- DO expose the UI parts of a composite as slots, with the default implementation of each UI part exported, so that
  replacing one UI part does not mean copying the rest

<!-- F252 -->
- DO give each composite two modes of entry

| Mode | Takes | Gives up |
|---|---|---|
| Strict | A composite definition, control bindings, switches for features | Access to the UI parts |
| Free | The same UI parts, composed by the caller | Nothing |

## How Dataverse does it

## Acceptance

<!-- F098 -->
Test: for any screen, a tool can list the level of extension of everything on it.

<!-- F434 -->
- a tool can list the level of extension of every screen of a workload

## Related

<!-- F201 -->
The extension model of a single control, with its vocabulary (controller, module, UI part, service, hook, slot, surface,
adapter), is in the guidance for agents that ships with the npm package and is not repeated here.
