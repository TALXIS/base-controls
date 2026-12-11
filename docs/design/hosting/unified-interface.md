# Unified Interface

How a UI control takes the place of a field control or a composite inside Dataverse's own UI, the Unified Interface.

<!-- F217 -->
The first-party host lets a control be bound where the host would draw its own. The frontend uses that to replace what
the first-party host draws, one piece at a time, in a workload that stays in the first-party host.

## Example

## How it works

<!-- F218 -->
| Replaced | Bound as | Declared in | Vendor's documentation |
|---|---|---|---|
| The control of an attribute | A field control | The form | Covers it |
| A subgrid or the grid of a view | A dataset control | The form, or the control configuration of the entity | Covers it |
| The body of a form | The form composite as one control on a form that holds nothing else. The host's form still loads and saves the record and keeps its command bar | The form | Does not cover it |
| A page | A control opened as a page | The sitemap entry or the navigation call | Does not cover it |
| Navigation, command bar, dialogs of the host | Not replaceable there | Available in the TALXIS host | |

## Rules

<!-- F103 -->
- DO make every field control and every composite bindable in the first-party host in place of the host's own controls:
  for an attribute, for a subgrid or a view, for a form, for a page

<!-- F104 -->
- DO let a workload that runs in the first-party host adopt the frontend one control binding at a time. A replacement is
  a control binding in the metadata, at level 2, and is undone by changing that control binding back

<!-- F105 -->
- DO NOT require a move to another host for the use of a UI component

<!-- F106 -->
- DO use what the first-party host makes possible, whether Microsoft documents it or not, and mark where the
  documentation does not cover it ([replacement](#how-it-works))

<!-- F219 -->
- DO use what the first-party host makes possible, whether Microsoft documents it or not. Waiting for documented
  support is not a reason to keep a piece that the first-party host draws

<!-- F220 -->
- DO mark a technique Microsoft's documentation does not cover, as in the table, and keep a test for it against the
  first-party host, so that a change in that host is noticed

<!-- F221 -->
- DO have a fallback where one exists: a control that the host will not open as a page is placed on a page the host
  does open

<!-- F222 -->
- DO deliver the controls of the frontend as a solution as well as in the npm package, so that an environment registers
  them and a control binding can name them

<!-- F223 -->
- DO make a replacement equal in behavior to what it replaces before it is offered, and better where the frontend's
  design differs. A difference is documented with the control

<!-- F224 -->
- DO keep a replacement free of code in the workload: the control binding and its parameters are all there is

<!-- F225 -->
- DO report, for a workload, which pieces of its screens the first-party host still draws. When none are left, the
  workload runs in the TALXIS host unchanged

## How Dataverse does it

## Acceptance

<!-- F108 -->
A workload in the first-party host with everything replaceable replaced looks and behaves as it does in the TALXIS host.

<!-- F414 -->
- in the first-party host, the control of an attribute, a subgrid, the grid of a view and a form are each replaced by
  a control binding, with no code in the workload

## Related
