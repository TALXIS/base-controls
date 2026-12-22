# Pages and navigation

A page is what a host shows in its main area, a dialog or a side pane. Forms, views, dashboards, web resources, custom
pages, generative pages and
[control pages](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-page) are pages. A page
input, a TypeScript type of this repository, addresses every page. The shell around the pages holds the navigation from
the sitemap and the command bar.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support engineer
moves through three pages:

| The support engineer | Page input | Where it opens |
|---|---|---|
| Selects the subarea "Tickets" | A list of `sd_ticket`, with the view "Active tickets" | The main area |
| Opens a ticket | A record of `sd_ticket`, with its id | The main area |
| Opens a related ticket from a subgrid | A record of `sd_ticket`, with its id | A side pane |

## How it works

### Page inputs

| Page input | Opens | `pageType` of `navigateTo` |
|---|---|---|
| Record | A form page | `entityrecord` |
| List | A view page | `entitylist` |
| Dashboard | A dashboard page | `dashboard` |
| Web resource | An HTML web resource | `webresource` |
| Custom page | A custom page | `custom` |
| Generative page | A generative page | `generative` |
| Control | A control page | None. Unified Interface opens no control as a page (FP01); only hosts of this repository do |

The host services map the navigation calls of the
[Client API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#client-api), such as
`Xrm.Navigation.navigateTo` and `openForm`, to page inputs ([host services](../hosts/host-services.md)).

### Where a page opens

`navigateTo` opens a page in the main area or in a dialog (FP02). A side pane is a separate call, whose `navigate` takes
the same page input (FP05).

A page can open without the host's navigation and command bar. Dataverse hides them with parameters of the address
(FP04). The navigation call and the sitemap entry both carry that option ([FPN-6](#fpn-6)). A form hides its command
bar, the body of its header and its tabs with form display options
([FI03](../hosts/unified-interface.md#how-dataverse-does-it)).

## Rules

- <a id="fpn-1"></a>FPN-1 DO open every page through a page input, whether from a sitemap entry, a command, a script or
  a link
- <a id="fpn-2"></a>FPN-2 DO let the page input express every page that `Xrm.Navigation.navigateTo` opens (FP01), and
  map the navigation calls of the Client API to it
- <a id="fpn-3"></a>FPN-3 DO make the address in the browser the page input
- <a id="fpn-4"></a>FPN-4 DO NOT carry a switch in an address that the declaration can carry. The same page would then
  differ by the link that opened it
- <a id="fpn-5"></a>FPN-5 DO open a page in the main area, in a dialog or in a side pane from one implementation
- <a id="fpn-6"></a>FPN-6 DO let the navigation call and the sitemap entry open a page without the host's navigation and
  command bar

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FP01 | `Xrm.Navigation.navigateTo` takes a page input of one of six kinds: entity list, entity record, dashboard, HTML web resource, custom page and generative page. None of them opens a code component alone | Documentation: [navigateTo](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto) |
| FP02 | `navigateTo` opens a page inline or in a dialog, and a dialog in the center or on the far side. An entity list opens only inline. A record opened in create mode in a dialog returns the saved record; a generative page in a dialog returns its output value | Documentation: [navigateTo](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto#return-value) |
| FP03 | The address `main.aspx` names an app module by `appid` or `appname`, never both, and a page by `pagetype`, `etn`, `id`, `viewid` and `viewtype`. `viewtype` is 1039 for a saved query and 4230 for a user query. `extraqs` passes parameters to a form, a `formid` among them | Documentation: [open forms and views with a URL](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url) |
| FP04 | The parameters `navbar=off` and `cmdbar=false` of the address hide the navigation bar and the command bar; `navbar=entity` shows only the navigation to related entities on a form. `navbar` has no effect in multisession app modules | Documentation: [open forms and views with a URL](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url#url-addressable-forms-and-views) |
| FP05 | `Xrm.App.sidePanes.createPane` creates a side pane, and the pane's `navigate` shows a page; it takes the page input of `navigateTo`. Side panes run in web browsers only | Documentation: [side panes](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/create-app-side-panes), [AppSidePane](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-app-appsidepane) |

## Acceptance

- A script written for Unified Interface calls `navigateTo` with `pageType: "entityrecord"` and `target: 2`, and the
  TALXIS host opens the ticket in a dialog
- A script written for Unified Interface opens a ticket in a side pane with `Xrm.App.sidePanes`, and the TALXIS host
  opens it there

## Related

- [Renderers](renderers.md): what fills a page
- [Host services](../hosts/host-services.md): navigation as a service of the host
- [Unified Interface](../hosts/unified-interface.md): where a control page sits in Unified Interface
- [Extension levels](../extending/extension-levels.md): the control page as a level of extension
