# Renderers

How a declaration becomes a screen, the same way in every host.

## Example

## How it works

<!-- F044 -->
These formats stay at the edge of the frontend. A reader in the frontend turns FormXml into the typed
composite definition the form composite takes, and no UI component handles XML.

<!-- F227 -->
| Declaration | Renderer | Notes |
|---|---|---|
| App module | Shell | Which sitemap, which component instances, which theme |
| Sitemap | Navigation | Areas, groups, subareas; each subarea is a page input |
| Form, as FormXml | Form composite, on a form page or in a dialog | Header, tabs, form columns, sections, form rows, cells, footer; events and script libraries; every kind of form |
| Control binding in a form cell or a view | Control loader | The class identifier or the custom control name selects the control; its parameters come from the declaration |
| View, as a saved query | Dataset control, on a view page or as a subgrid | Query and layout; quick find, lookup and associated views; personal views |
| Commands declared in metadata | Command bar | Buttons, flyouts, rules; on a form, a view, a subgrid and the app module |
| Dashboard | Dashboard page | |
| Chart | Chart control | |
| Theme | Theme service | |
| Labels | Labels | Every text a UI component draws, in the languages of the user |

## Rules

<!-- F061 -->
- DO render all of a workload from its metadata with no code written for that workload: navigation from the
  sitemap, forms from FormXml, views from saved queries, commands from their declarations, the look from a theme

<!-- F064 -->
- DO treat every callback that hands a UI component what a declaration already says as a gap in the renderer

<!-- F066 -->
- DO keep the formats of the reference platform at the edge. A reader in the frontend turns a format into the typed
  composite definition a composite takes; no UI component handles XML

<!-- F228 -->
- DO resolve the control of a cell from the declaration: the control the form names, else the standard control of
  the attribute type. A cell without an attribute, such as a subgrid, a quick view or a web resource, is resolved the
  same way

<!-- F229 -->
- DO render a declaration the frontend does not support as a visible placeholder that names it, and report it. Nothing
  is dropped silently

<!-- F230 -->
- DO keep one implementation of each renderer. Two generations of one composite coexist only for the length of a
  migration, and the older one is not exported

<!-- F231 -->
- DO accept the form as the data API delivers it. The typed reader of FormXml in this repository reads that one
  document; it neither validates it nor merges solution layers

## How Dataverse does it

## Acceptance

<!-- F068 -->
Test: a workload made only of component instances renders completely, in every host, with no code of its own.

<!-- F411 -->
- a workload made of an entity, forms, views, commands, a sitemap and an app module renders with no code of its own

<!-- F412 -->
- a declaration the frontend does not support shows as a placeholder that names it

<!-- F450 -->
| Measure | Budget |
|---|---|
| Code written for a workload made only of declarations | none |

## Related
