# Unified Interface

Unified Interface is Dataverse's own UI for
[app modules](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#app-module). A control of the
frontend can replace what Unified Interface draws for an attribute, a subgrid, a view, a form or a page.

A workload adopts the frontend this way, one
[control binding](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-binding) at a time,
and stays in Unified Interface. Once nothing replaceable is left, the same workload runs in the TALXIS host.

## Example

The [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example) runs in Unified
Interface. The team replaces what Unified Interface draws, one control binding at a time:

| Step | Control binding | Unified Interface still draws |
|---|---|---|
| 1 | A field control of this repository for `sd_priority`, on the main form of tickets | Everything else |
| 2 | The dataset control for the view "Active tickets" | The form, navigation, the command bar, alert and confirm dialogs |
| 3 | The form composite, alone on the one tab of the main form of tickets, over the whole form body | Navigation, the command bar, alert and confirm dialogs |

After step 3, the report of [FUI-9](#fui-9) lists navigation, the command bar and the alert and confirm dialogs, which
only the TALXIS host replaces.

## How it works

### What can be replaced

Unified Interface draws its own grids, dashboards and field controls as code components (FI10). A control of the
frontend takes the place of one of them:

| Replaced | Bound as | Declared in | Dataverse |
|---|---|---|---|
| The control of an attribute | A field control, for every attribute type but those of FI08 | The form | FI01, FI08 |
| A subgrid, or the grid of a view | A dataset control | The form, or the control configuration of the entity or of one view | FI02 |
| The body of a form | The form composite, alone on a tab that fills the form body. Unified Interface still loads and saves the record | The form | FI03 |
| A page | A control on a custom page. Unified Interface opens no control as a page | The custom page | [FP01](../rendering/pages-and-navigation.md#how-dataverse-does-it), FI05 |
| A form opened as a dialog | As the form it is: field controls, and the form composite on a tab | The form | FI06 |
| Navigation, the command bar, alert, confirm and error dialogs | Not replaceable in Unified Interface. The TALXIS host replaces them | | FI06 |

Open: whether a generative page (FI09) may carry a
[control page](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-page) as well. It runs
React code inside the app module, but reads data through its own data API, not through the code component context.

Open: whether a dialog form ([FR13](../rendering/renderers.md#how-dataverse-does-it)) takes code components, since its
controls are bound to no entity.

## Rules

- <a id="fui-1"></a>FUI-1 DO make every field control and every composite bindable in Unified Interface where the table
  [What can be replaced](#what-can-be-replaced) allows
- <a id="fui-2"></a>FUI-2 DO make each replacement one control binding with its parameters, at
  [level 2](../extending/extension-levels.md), and nothing else in the workload
- <a id="fui-3"></a>FUI-3 DO NOT require a move to another host for the use of a UI component
- <a id="fui-4"></a>FUI-4 DO use what Unified Interface makes possible, whether Microsoft Learn documents it or not.
  Waiting for documentation keeps a piece that Unified Interface draws
- <a id="fui-5"></a>FUI-5 DO mark each technique that Microsoft Learn doesn't document in
  [What can be replaced](#what-can-be-replaced), and keep a test of it against Unified Interface. A change in Unified
  Interface then fails the test
- <a id="fui-6"></a>FUI-6 DO place a control page on a custom page in Unified Interface. Document with it that a custom
  page doesn't use the modern theme (FY07, [FHO-2](hosts.md#fho-2))
- <a id="fui-7"></a>FUI-7 DO ship the controls as a solution as well as in the npm package. A control binding can name
  only a control that the environment has registered
- <a id="fui-8"></a>FUI-8 DO NOT offer a replacement before it behaves as what it replaces. Document each difference
  with the control
- <a id="fui-9"></a>FUI-9 DO report, for a workload, which pieces of its screens Unified Interface still draws
- <a id="fui-10"></a>FUI-10 DO raise the `version` in the manifest of every control whose code changes, in the solution
  that ships it. An environment otherwise keeps the old bundle (FI11)

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FI01 | A code component can replace the control of an attribute on a form, configured for each form and for each client: web, phone or tablet | Documentation: [add code components to forms and views](https://learn.microsoft.com/power-apps/developer/component-framework/add-custom-controls-to-a-field-or-entity) |
| FI02 | A dataset code component can replace the grid of all views of an entity, of one view, or of one subgrid on a form | Documentation: [dataset code component tutorial](https://learn.microsoft.com/power-apps/developer/component-framework/tutorial-create-model-driven-app-dataset-component) |
| FI03 | A tab set to `singleComponent` shows its first control over the whole height and width of the form body, and the form still loads and saves the record. The command bar, the body of the header and the list of tabs can each be hidden. The Client API or a hand edit of FormXml sets these display options | Documentation: [form display options](https://learn.microsoft.com/power-apps/maker/model-driven-apps/design-productive-forms#using-form-display-options-to-simplify-forms), [setContentType](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui-tabs/setcontenttype), [headerSection](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/formcontext-ui-headersection) |
| FI05 | A custom page can hold code components. Their calls to `webAPI` and `navigation` work once the custom page is published. Custom pages don't use the modern theme of the app module (FY07) | Documentation: [code components on a custom page](https://learn.microsoft.com/power-apps/maker/model-driven-apps/page-code-components), [modern look in custom pages](https://learn.microsoft.com/power-apps/user/modern-fluent-design#2-can-i-use-the-modern-refreshed-look-in-custom-pages) |
| FI06 | Learn documents code components on forms, views, dashboards, the grids of home pages and custom pages. A dialog that shows a form, such as a main form dialog, is that form and shows its code components. Only alert, confirm and error dialogs, the sitemap and the command bar take none. The command bar of a form can be hidden (FI03). Commands change in the command designer, with Power Fx or JavaScript | Documentation: [code components overview](https://learn.microsoft.com/power-apps/developer/component-framework/overview), [main form dialog](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-main-form-dialog), [command designer](https://learn.microsoft.com/power-apps/maker/model-driven-apps/use-command-designer) |
| FI07 | Code components ship in solutions, which a solution project packs from the code components it references. They move between environments like other component instances | Documentation: [code components ALM](https://learn.microsoft.com/power-apps/developer/component-framework/code-components-alm) |
| FI08 | A property of a code component can't be bound to a customer lookup, a record owner lookup, a party list or a regarding lookup, to status or status reason, to a whole number formatted as duration, language or time zone, or to a file attribute | Documentation: [manifest property](https://learn.microsoft.com/power-apps/developer/component-framework/manifest-schema-reference/property) |
| FI09 | A generative page is React and TypeScript code that runs inside an app module as a page. The sitemap or `navigateTo` with `pageType` `generative` opens it inline, in a dialog or in a side pane. It reads data through a page data API, not the code component context. Its code can be edited by hand, it is solution-aware, and PAC CLI deploys it | Documentation: [generative pages](https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages), [dataApi](https://learn.microsoft.com/power-apps/developer/model-driven-apps/generative-page/data-api/), [navigateTo](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto) |
| FI10 | Unified Interface draws its own grids, dashboards, charts and field controls with code components of the same framework | Observed |
| FI11 | An environment uses a changed code component only once the `version` in its manifest is raised, at least in its last part | Documentation: [code components ALM](https://learn.microsoft.com/power-apps/developer/component-framework/code-components-alm#incrementing-the-patch-version), [common issues](https://learn.microsoft.com/power-apps/developer/component-framework/issues-and-workarounds) |

## Acceptance

- With every replaceable piece replaced, the support desk looks and behaves in Unified Interface as in the TALXIS host.
  It moves to the TALXIS host with no change to its metadata
- In Unified Interface, one control binding each replaces the control of `sd_priority`, a subgrid, the view "Active
  tickets" and the main form of tickets. Changing a control binding back restores what Unified Interface drew

## Related

- [Hosts](hosts.md): Unified Interface among the hosts of the frontend
- [Code component context and Client API](code-component-context-and-client-api.md): the Client API and the
  code component context that a control gets
- [Extension levels](../extending/extension-levels.md): a control binding at level 2
- [Composite definitions](../rendering/composite-definitions.md): how a composite bound in a form is configured
- [Pages and navigation](../rendering/pages-and-navigation.md): the pages that `navigateTo` opens
- [Testing](../structure/testing.md): the tests that run against Unified Interface
