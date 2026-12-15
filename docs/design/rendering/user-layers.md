# User layers

A [user layer](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#user-layer) holds the changes
that one person or team makes to forms, views, navigation or commands for themselves. Its design is the kernel's
([kernel: user layers](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md)). This topic
covers the frontend's part: where a person makes, switches off and removes such a change. It also covers how user layers
apply on Dataverse, which knows nothing of them.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support agent
works in the view "Active tickets":

| The support agent | The frontend |
|---|---|
| Removes the column "created on" and widens `sd_priority` | Saves both as differences in the support agent's user layer |
| Asks an AI assistant to put `sd_priority` first | Saves that as a difference too |
| Switches the user layer off | Shows the view as deployed |
| Removes the user layer | Deletes the differences |

Before the removal, a deployment adds the column "customer" to the view. The support agent sees it without doing
anything, because the user layer holds differences, not a copy of the view.

## How it works

### What a person leaves behind

What a person leaves behind on a screen goes into their user layer. Examples are the view they selected for an entity, a
grid's columns, their widths and the grid's filters. Dataverse keeps such changes only while the page is open or the
browser runs (FU01, FU04). To keep them, a person saves a personal view, which is a copy, or sets a personal default
view (FU02).

An agent that acts for a person changes the screen the same way. Nothing is generated or deployed.

### Where user layers are applied

| Back end | Who applies the user layers |
|---|---|
| The backend | The backend, which stores them and serves the effective metadata for each [resolution context](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#resolution-context) |
| Dataverse | The kernel, in the browser behind the metadata provider ([UL-8](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-8)) |

On Dataverse, a user layer shows only in a host of this repository. Unified Interface shows the view as deployed. The
frontend's own code resolves no user layer ([FRN-3](renderers.md#frn-3)).

## Rules

- <a id="ful-1"></a>FUL-1 DO save what a person, or an agent on their behalf, changes on a screen for themselves as
  differences in that person's user layer
- <a id="ful-2"></a>FUL-2 DO let a person see what their user layer changes, switch it off and remove it
- <a id="ful-3"></a>FUL-3 DO show a person, on the screen concerned, each difference that a deployment dropped from
  their user layer ([UL-2](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-2))

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FU01 | A change to the columns, filter, sort or column widths of a view on a grid page stays unsaved. Switching the view or leaving the page reverts it. To keep it, the person saves a new personal view, or overwrites a view they may write | Documentation: [save your view](https://learn.microsoft.com/power-apps/user/grid-filters-advanced#save-your-view) |
| FU02 | A person can set a view as their default for an entity, in every app module of the environment, and reset it to the default the administrator set | Documentation: [change the default view](https://learn.microsoft.com/power-apps/user/grid-filters-advanced#change-the-default-view) |
| FU03 | A person can hide views in the view selector for themselves, in every app module. Hiding a saved query needs the administrator's permission | Documentation: [hide views](https://learn.microsoft.com/power-apps/user/grid-filters-advanced#hide-views) |
| FU04 | In a subarea that opens a view, an app module remembers the view a person last selected until they close the browser | Documentation: [open forms and views with a URL](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url#url-addressable-forms-and-views) |

## Acceptance

- On Dataverse, a support agent's change to "Active tickets" shows in the TALXIS host, and Unified Interface shows the
  view as deployed
- An AI assistant asked by a support agent to put `sd_priority` first adds a difference to the support agent's
  user layer. Removing the difference restores the view

## Related

- [Kernel: user layers](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md): the design,
  what a user layer may change, and how user layers stack
- [Kernel: effective metadata](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md):
  resolution contexts
- [Renderers](renderers.md): where the kernel's result reaches the screen
- [Composite definitions](composite-definitions.md): the user layer as a carrier
