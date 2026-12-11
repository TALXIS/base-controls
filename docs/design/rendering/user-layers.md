# User layers

How the frontend applies the changes a person made to forms and views for themselves, with the kernel in the browser
where the server cannot.

## Example

## How it works

<!-- F241 -->
| Composite | Data in its API | Carrier to aim for |
|---|---|---|
| What a user left behind | Selected view, grid column widths, filters | A user layer |

## Rules

<!-- F132 -->
- DO express a change made at run time, for one person or by an agent on their behalf, as a user layer that can be
  inspected and removed. Nothing is generated or deployed for it

<!-- F239 -->
- DO express a change made for one person, or by an agent on their behalf, as a user layer over the
  composite definition. It can be inspected, switched off and removed

## How Dataverse does it

## Acceptance

<!-- F448 -->
- an agent asked to rearrange a screen produces a change to a composite definition, and removing the change restores
  the screen

## Related
