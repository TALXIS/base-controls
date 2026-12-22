# User layers

A [user layer](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#user-layer) holds the changes
that one person or team makes to forms, views, navigation or commands for themselves. Its design is the kernel's
([kernel: user layers](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md)). This topic
covers the frontend's part: where a person makes, chooses and removes such a change. It also covers how user layers
apply on Dataverse, which knows nothing of them.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support engineer
works in the view "Active tickets":

| The support engineer | The frontend |
|---|---|
| Removes the column "created on" and puts `sd_priority` first | Saves both as differences in the support engineer's user layer |
| Asks an AI agent to show only Critical tickets | Saves the filter as a difference too |
| Keeps a second variant of the view without that filter, and switches to it | Shows the view with the columns changed and no filter |
| Removes the user layer of the second variant | Shows that variant as deployed |

Before the removal, a deployment adds the column "customer" to the view. The support engineer sees it in both variants
without doing anything.

## How it works

### What a person leaves behind

What a person changes on a screen for themselves goes into their user layer, as far as the kernel allows
([ULC-3](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/what-a-user-layer-may-change.md#ulc-3)).
For a view, that is its columns, their order and its filter. An AI agent that acts for a person changes the screen the
same way. Nothing is generated or deployed.

Open: the view a person selected for an entity. The kernel's list doesn't hold it, so it goes into a user layer once the
kernel allows it. Until then the frontend keeps it as Unified Interface does (FU02, FU04).

Dataverse keeps a person's grid changes only while the page is open (FU01). It keeps the view last selected in a subarea
until the browser closes (FU04). A personal default view and hidden views hold in every app module and on every device
(FU02, FU03, FU05). A personal view is a user query: a copy of the view ([FR04](renderers.md#how-dataverse-does-it)).

### Where user layers are applied

The kernel resolves user layers wherever the back end is
([UL-8](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-8)). The frontend's own
code resolves none ([FRN-3](renderers.md#frn-3)).

| Back end | Where the kernel resolves them | Where they are stored |
|---|---|---|
| The backend | In the backend, which serves the effective metadata for each [resolution context](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#resolution-context) | In the backend |
| Dataverse | In the browser, behind the metadata provider ([FMP-2](../data/metadata-provider.md#fmp-2)) | Open |

On Dataverse, a user layer shows only in a host of this repository. Unified Interface shows the view as deployed. A
metadata snapshot holds no user layers
([MS-7](https://github.com/TALXIS/metadata/blob/master/docs/design/formats/metadata-snapshots.md#ms-7)).

Open: where Dataverse stores user layers. The direction is a configured component type for each of user-defined
attributes, forms and sitemaps. They come first in TALXIS's own solutions, later as well-known component types of the
kernel. Until then, nothing stores general user layers on Dataverse. Each solution layer of a configured component type
holds a whole record
([kernel: subcomponents](https://github.com/TALXIS/metadata/blob/master/docs/design/metadata/subcomponents.md#sub-parts-with-solution-layers-of-their-own)).

Open: who edits the user layer of a team, and who sets the team's priority
([UL-11](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-11)).

## Rules

- <a id="ful-1"></a>FUL-1 DO save what a person, or an AI agent for them, changes on a screen for themselves into their
  user layer ([UL-1](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-1))
- <a id="ful-2"></a>FUL-2 DO let a person see what their user layer changes, keep several variants and choose the one in
  use ([UL-6](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-6)), and remove a
  user layer
- <a id="ful-3"></a>FUL-3 DO show a person, on the screen concerned, each difference that a deployment dropped from
  their user layer or from the user layer of their team
  ([UL-2](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-2))

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FU01 | A change to the columns, filter, sort or column widths of a view on a grid page stays unsaved. Switching the view or leaving the page reverts it. To keep it, the person saves a new personal view, or overwrites a view they may write | Documentation: [save your view](https://learn.microsoft.com/power-apps/user/grid-filters-advanced#save-your-view) |
| FU02 | A person can set a view as their default for an entity, in every app module of the environment, and reset it to the default the administrator set | Documentation: [change the default view](https://learn.microsoft.com/power-apps/user/grid-filters-advanced#change-the-default-view) |
| FU03 | A person can hide views in the view selector for themselves, in every app module and on every device. It needs modern advanced find, and for views the organization owns the environment setting "Allow users to hide system views". The default view can't be hidden | Documentation: [hide views](https://learn.microsoft.com/power-apps/user/grid-filters-advanced#manage-and-share-personal-views), [feature settings](https://learn.microsoft.com/power-platform/admin/settings-features#advanced-find-options) |
| FU04 | In a subarea whose address names a view, the view selector stays, and the app module remembers the view a person last selected until the browser closes | Documentation: [open forms and views with a URL](https://learn.microsoft.com/power-apps/developer/model-driven-apps/open-forms-views-dialogs-reports-url#display-a-view-in-the-application-navigation-using-the-site-map) |
| FU05 | Dataverse keeps a user's view personalization on the server, in the `userentityuisettings` table, and stamps its last change on the user's `usersettings` | Documentation: [usersettings](https://learn.microsoft.com/power-apps/developer/data-platform/reference/entities/usersettings#writable-columns-attributes) |

## Acceptance

- On Dataverse, a support engineer's change to "Active tickets" shows in the TALXIS host, and Unified Interface shows
  the view as deployed
- An AI agent asked by a support engineer to put `sd_priority` first adds a difference to the support engineer's
  user layer. Removing the difference restores the view

## Related

- [Kernel: user layers](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md): the design,
  variants, and how user layers stack
- [Kernel: what a user layer may change](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/what-a-user-layer-may-change.md):
  forms, views, navigation and commands
- [Kernel: effective metadata](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md):
  resolution contexts
- [Renderers](renderers.md): where the kernel's result reaches the screen
- [Where composite definitions are stored](where-composite-definitions-are-stored.md): the user layer as a carrier
