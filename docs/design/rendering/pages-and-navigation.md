# Pages and navigation

A page is what a host shows in its main area, in a dialog or in a side pane: a form, a view, a dashboard, a web
resource, a custom page or a
[control page](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#control-page). A page input, a
TypeScript type of this repository, addresses every page. The shell around the pages holds the navigation from the
sitemap and the command bar.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support agent
moves through three pages:

| The support agent | Page input | Where it opens |
|---|---|---|
| Selects the subarea "Tickets" | A list of `sd_ticket`, with the view "Active tickets" | The main area |
| Opens a ticket | A record of `sd_ticket`, with its id | The main area |
| Opens a related ticket from a subgrid | A record of `sd_ticket`, with its id | A side pane |

The address in the browser holds the page input, so a copied link opens the same page.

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
| Control | A control page | None: an addition of the frontend |

The host services map the navigation calls of the
[Client API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#client-api), such as
`Xrm.Navigation.navigateTo` and `openForm`, to page inputs ([host services](../hosting/host-services.md)).

### Where a page opens

One page opens in three places: the main area, a dialog or a side pane. `navigateTo` names the place with its `target`
and `position` (FP02). A control that fills the screen opens without the host's navigation and command bar; the
navigation call and the sitemap entry both carry that option. Dataverse does the same with parameters of the address
(FP04).

## Rules

- <a id="fpn-1"></a>FPN-1 DO open every page through a page input, whether from a sitemap entry, a command, a script or
  a link
- <a id="fpn-2"></a>FPN-2 DO let the page input express every page that `Xrm.Navigation.navigateTo` opens (FP01), and
  map the navigation calls of the Client API to it
- <a id="fpn-3"></a>FPN-3 DO make the address in the browser the page input
- <a id="fpn-4"></a>FPN-4 DO NOT carry a switch in an address that the declaration can carry. The same page would then
  differ by the link that opened it
- <a id="fpn-5"></a>FPN-5 DO open a page in the main area, in a dialog or in a side pane from one implementation
- <a id="fpn-6"></a>FPN-6 DO let a page be shown without the host's navigation and command bar, as an option of the
  navigation call and of the sitemap entry

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FP01 | `Xrm.Navigation.navigateTo` takes a page input of one of six kinds: entity list, entity record, dashboard, HTML web resource, custom page and generative page | Documentation: [navigateTo](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto) |
| FP02 | `navigateTo` opens a page inline or in a dialog, and a dialog in the center or on the far side. An entity list opens only inline | Documentation: [navigateTo](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-navigation/navigateto) |
| FP03 | The address `main.aspx` names an app module by `appid` or `appname`, and a page by `pagetype`, `etn`, `id`, `viewid` and `viewtype` | Documentation: [open forms and views with a URL](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url) |
| FP04 | The parameters `navbar=off` and `cmdbar=false` of the address hide the navigation bar and the command bar. `navbar` has no effect in multisession app modules | Documentation: [open forms and views with a URL](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url#url-addressable-forms-and-views) |

## Acceptance

- A script written for Unified Interface calls `navigateTo` with `pageType: "entityrecord"` and `target: 2`, and the
  TALXIS host opens the ticket in a dialog

## Related

- [Renderers](renderers.md): what fills a page
- [Host services](../hosting/host-services.md): navigation as a service of the host
- [Extension levels](../extending/extension-levels.md): the control page as a level of extension
