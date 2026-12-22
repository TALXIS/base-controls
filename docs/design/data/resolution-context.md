# Resolution context

Effective metadata depends on who asks, and in which app module
([UL-9](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-9),
[EM-2](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md#em-2)). The
metadata provider names this
[resolution context](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#resolution-context).

## How it works

| Part | Taken from |
|---|---|
| App module | The page input of the open page ([pages and navigation](../rendering/pages-and-navigation.md)) |
| User | The id of the signed-in user (FA07) |
| Teams and security roles | The user's teams, and the security roles of the user and of those teams, read through the data API. Unified Interface gives the security roles in its user settings (FA07) |

TALXIS/backend resolves metadata itself: it gets the app module with each request and the user from its token. Open: how
a request in Dataverse's protocols names its app module.

## Rules

- <a id="frc-1"></a>FRC-1 DO name the signed-in user's resolution context in every request for effective metadata:
  app module, user, teams and security roles. Without it, a person sees a form assigned to other security roles
  ([E02](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md#how-dataverse-does-it))

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FA07 | `Xrm.Utility.getGlobalContext().userSettings` gives the user's id and `roles`: the security roles assigned to the user and to the teams the user belongs to, each with its id and name. `roles` exists in Unified Interface only | Documentation: [userSettings](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/xrm-utility/getglobalcontext/usersettings) |

## Acceptance

- In one browser, two people with different security roles open the main form of tickets in turn, in the TALXIS host on
  Dataverse. Each gets the form their security roles allow

## Related

- [Metadata provider](metadata-provider.md): where the kernel resolves metadata in the browser
- [User layers](../rendering/user-layers.md): what one person changes on a screen for themselves
- [Kernel: effective metadata](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/effective-metadata.md):
  resolution contexts
