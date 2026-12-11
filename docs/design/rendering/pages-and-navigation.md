# Pages and navigation

The shell, the pages (form, view, dashboard, control page), and how a person moves between them.

<!-- F243 -->
A page is addressed by a page input, a TypeScript type this repository owns: a record, a list, a dashboard, a web
resource, a custom page, a control.

## Example

## How it works

## Rules

<!-- F244 -->
- DO make the page input the only way to open a page, from a sitemap entry, a command, a script or a link. The
  address in the browser is that input

<!-- F245 -->
- DO open the same page as a main page, a dialog or a side pane from one implementation

<!-- F246 -->
- DO let a page be shown without the navigation and command bar of the host, as an option of the navigation call and
  of the sitemap entry, for a control that fills the screen

<!-- F247 -->
- DO NOT carry feature switches in an address that the declaration can carry

## How Dataverse does it

<!-- F243 -->
A page input covers what `Xrm.Navigation.navigateTo` accepts, and the host services map the navigation calls of the
client API to it.

## Acceptance

## Related
