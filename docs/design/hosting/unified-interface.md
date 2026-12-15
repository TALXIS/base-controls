# Unified Interface

Unified Interface is Dataverse's own UI for
[app modules](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#app-module). A control of the
frontend can take the place of what Unified Interface draws: the control of an attribute, a subgrid or a view, the body
of a form, a page.

A workload adopts the frontend this way, one
[control binding](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-binding) at a time,
and stays in Unified Interface. Once nothing replaceable is left, the same workload runs in the TALXIS host.

## Example

The [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example) runs in Unified
Interface. The team replaces what Unified Interface draws, one control binding at a time:

| Step | Control binding | Unified Interface still draws |
|---|---|---|
| 1 | A field control of this repository for `sd_priority`, on the main form of tickets | Everything else |
| 2 | The dataset control for the view "Active tickets" | The form, navigation, the command bar, dialogs |
| 3 | The form composite, as the only control on the main form of tickets | Navigation, the command bar, dialogs |

Changing a control binding back undoes its step. After step 3, the report of [FUI-9](#fui-9) lists navigation, the
command bar and dialogs, which only the TALXIS host replaces.

## How it works

### What can be replaced

| Replaced | Bound as | Declared in | Dataverse |
|---|---|---|---|
| The control of an attribute | A field control | The form | FI01 |
| A subgrid, or the grid of a view | A dataset control | The form, or the control configuration of the entity or of one view | FI02 |
| The body of a form | The form composite, as the only control on a form that holds nothing else. Unified Interface still loads and saves the record and keeps its command bar | The form | FI03, not documented |
| A page | A control opened as a page | The sitemap entry or the navigation call | FI04, not documented |
| A page, where Unified Interface won't open a control as one | A control on a custom page | The custom page | FI05 |
| Navigation, the command bar, dialogs | Not replaceable in Unified Interface. The TALXIS host replaces them | | FI06 |

### Delivery

The controls of this repository ship in the npm package and as a solution. An environment registers a control from the
solution, so that a control binding can name it (FI07).

## Rules

- <a id="fui-1"></a>FUI-1 DO make every field control and every composite bindable in Unified Interface in place of its
  own controls: for an attribute, a subgrid or a view, a form and a page
- <a id="fui-2"></a>FUI-2 DO make each replacement one control binding with its parameters, at
  [level 2](../extending/extension-levels.md), and nothing else in the workload. Changing the control binding back then
  undoes it
- <a id="fui-3"></a>FUI-3 DO NOT require a move to another host for the use of a UI component
- <a id="fui-4"></a>FUI-4 DO use what Unified Interface makes possible, whether Microsoft Learn documents it or not.
  Waiting for documentation keeps a piece that Unified Interface draws
- <a id="fui-5"></a>FUI-5 DO mark each technique that Microsoft Learn doesn't document in
  [What can be replaced](#what-can-be-replaced), and keep a test of it against Unified Interface. A change in Unified
  Interface then fails the test
- <a id="fui-6"></a>FUI-6 DO place a control that Unified Interface won't open as a page on a custom page
- <a id="fui-7"></a>FUI-7 DO ship the controls as a solution as well as in the npm package. A control binding can name
  only a control that the environment has registered
- <a id="fui-8"></a>FUI-8 DO NOT offer a replacement before it behaves as what it replaces. Document each difference with
  the control
- <a id="fui-9"></a>FUI-9 DO report, for a workload, which pieces of its screens Unified Interface still draws

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FI01 | A code component can replace the control of an attribute on a form, configured for each form and for each client: web, phone or tablet | Documentation: [add code components to forms and views](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |
| FI02 | A dataset code component can replace the grid of all views of an entity, of one view, or of one subgrid on a form | Documentation: [dataset code component tutorial](https://learn.microsoft.com/power-apps/developer/component-framework/tutorial-create-model-driven-app-dataset-component) |
| FI03 | A form whose only control is one code component shows that code component as its body, while Unified Interface loads and saves the record and keeps its command bar | Assumed. Learn documents code components for attributes and datasets only |
| FI04 | `Xrm.Navigation.navigateTo` opens the list of an entity, a record, a dashboard, an HTML web resource, a custom page or a generative page. None of these is a code component alone | Documentation: [navigateTo](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto) |
| FI05 | A custom page can hold code components. Their calls to `webAPI` and `navigation` work once the custom page is published | Documentation: [code components on a custom page](https://learn.microsoft.com/power-apps/maker/model-driven-apps/page-code-components) |
| FI06 | Learn documents code components on forms, views, dashboards and custom pages, not in the navigation, the command bar or the dialogs of Unified Interface. Commands change in the command designer, with Power Fx or JavaScript | Documentation: [code components overview](https://learn.microsoft.com/power-apps/developer/component-framework/overview), [command designer](https://learn.microsoft.com/power-apps/maker/model-driven-apps/use-command-designer) |
| FI07 | Code components ship in solutions, built from a solution project that references them, and move between environments like other component instances | Documentation: [code components ALM](https://learn.microsoft.com/power-apps/developer/component-framework/code-components-alm) |

## Acceptance

- With every replaceable piece replaced, the support desk looks and behaves in Unified Interface as in the TALXIS host.
  It moves to the TALXIS host with no change to its metadata
- In Unified Interface, the control of `sd_priority`, a subgrid of tickets, the view "Active tickets" and the main form of
  tickets are each replaced by one control binding, and each is undone by changing it back

## Related

- [Hosts](hosts.md): Unified Interface among the hosts of the frontend
- [Host services](host-services.md): the Client API and the code component context that a control gets
- [Extension levels](../extending/extension-levels.md): a control binding at level 2
- [Composite definitions](../rendering/composite-definitions.md): how a composite bound in a form is configured
- [Testing](../structure/testing.md): the tests that run against Unified Interface
