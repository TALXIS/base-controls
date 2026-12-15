# Design system

The design system is how the frontend draws: Fluent UI, tokens and themes. Like things look alike in every workload and
host, and no screen styles itself.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), the organization
that runs it wants its brand color and logo. The team puts both into the theme and deploys it; no code changes:

| Part | What changes |
|---|---|
| The shell | The navigation takes the brand color, and the logo replaces the default one |
| The main form of tickets and the view "Active tickets" | Their accent colors follow the brand color |
| The countdown cell of the grid ([extension levels](../extending/extension-levels.md#example)) | Its color for an overdue ticket comes from a token, so it fits the new theme, a dark one too |

## How it works

### The parts of the look

| Part | What it is |
|---|---|
| Token | A named value for one drawn property: a color, a font, a space, a size, a radius, an elevation or a motion |
| Theme | What a customer chooses: brand colors, font, logo and header colors (FY02), and options of this repository such as a favicon, the navigation layout and the content width |
| Region | A part of the shell: navigation, command bar, page, form header, panel. A theme colors each region |
| Layout | One of a fixed set of layouts of the shell and of pages, chosen in a declaration |
| Density | How tightly the UI is drawn: a setting of the app module and a preference of each user (FY04) |
| Icon | One icon set, addressed by name |
| Text | A label, in every language the frontend supports |

The theme service of the host resolves a theme into tokens once ([host services](../hosting/host-services.md)). A
[UI component](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component) reads tokens and
the region it is drawn in, never the theme itself.

### Where a theme is carried

A theme is carried as Dataverse carries its modern theme: a web resource that the setting "Custom theme definition"
names, both in a solution (FY02). Deployments change it. The options of this repository extend that web resource as
[FDC-1](../rendering/declarations.md#fdc-1) allows, and Unified Interface ignores them (FY09). No
configured component type and no records hold a theme, and Unified Interface ignores the records of classic themes
(FY01).

### Generations of Fluent UI

A generation of Fluent UI is a major line with npm packages of its own, such as Fluent UI React v8 and v9. A host may
supply another generation than the frontend uses, as Unified Interface supplies v9 tokens to code components (FY03). The
theme service then maps the host's tokens to those of the frontend.

## Rules

- <a id="fds-1"></a>FDS-1 DO NOT write a literal color, size, space, font, radius, elevation or motion in a
  UI component; take it from a token
- <a id="fds-2"></a>FDS-2 DO express what a customer may change in the look as an option of the theme, never as code or
  a style sheet
- <a id="fds-3"></a>FDS-3 DO NOT offer styling for one screen. A need for it calls for a new option of the theme or a
  new UI component
- <a id="fds-4"></a>FDS-4 AVOID a style sheet of a workload. Where a host allows one, it is outside what the frontend
  supports on upgrade
- <a id="fds-5"></a>FDS-5 DO make a UI component work in any region and in a dark theme. A UI component assumes no
  background
- <a id="fds-6"></a>FDS-6 DO NOT give a UI component a density of its own. Density comes from the app module and the
  user
- <a id="fds-7"></a>FDS-7 DO apply a change of theme to every UI component of a mounted screen
- <a id="fds-8"></a>FDS-8 DO declare one generation of Fluent UI in each control, and load one in a browser page of a
  host of this repository. In Unified Interface the host decides
  ([FN01](../structure/npm-package.md#how-dataverse-does-it))
- <a id="fds-9"></a>FDS-9 DO build keyboard use, focus, contrast and screen reader support into each UI component, and
  test them there
- <a id="fds-10"></a>FDS-10 DO take every text that a UI component shows from labels. A consumer then adds or rewords a
  text without editing the UI component

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#evidence) |
|---|---|---|
| FY01 | A classic theme is a record of the `theme` entity: logo, navigation bar color, link colors, default colors of entities and more. Themes are created, changed and published in the environment, without code. One published theme is the default. Themes are not solution-aware; the Configuration Migration tool moves them. With the new look, which every app module uses from the April 2026 semiannual release, Unified Interface ignores classic themes | Documentation: [themes](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-themes-organization-branding), [query and edit a theme](https://learn.microsoft.com/power-apps/developer/model-driven-apps/query-and-edit-an-organization-theme), [honoring classic theming](https://learn.microsoft.com/power-apps/user/modern-fluent-design#honoring-classic-theming) |
| FY02 | A modern theme is XML in a web resource: a seed color that a palette of 16 slots is generated from, single slots overridden, a font, a logo and header colors. The environment value of the setting "Custom theme definition" names the web resource. The documented steps add both to a solution. It needs the new look, and some areas, such as legacy grids, don't use it. Once it is defined, the setting "Override app header color" is ignored | Documentation: [modern themes](https://learn.microsoft.com/power-apps/maker/model-driven-apps/modern-theme-overrides) |
| FY03 | The modern look of Unified Interface draws with the tokens of Fluent UI v9. A code component reads them from `context.fluentDesignLanguage`; one that uses Fluent UI v8 maps them with `createV8Theme` | Documentation: [modern theming](https://learn.microsoft.com/power-apps/developer/component-framework/fluent-modern-theming) |
| FY04 | Display density (Comfortable, Cozy or Compact) changes four spacing tokens: `spacingVerticalS`, `spacingVerticalM`, `spacingVerticalL` and `spacingHorizontalL`. It exists only in app modules with the header and navigation refresh. Unified Interface resolves it from the setting of the app module and the user's preference; a code component gets neither, only the tokens | Documentation: [modern theming](https://learn.microsoft.com/power-apps/developer/component-framework/fluent-modern-theming#make-spacing-respond-to-display-density) |
| FY05 | A code component reads the current theme each time `updateView` runs, and keeps no theme from an earlier run | Documentation: [modern theming](https://learn.microsoft.com/power-apps/developer/component-framework/fluent-modern-theming#make-spacing-respond-to-display-density) |
| FY06 | With the modern look, a person can't switch themes or turn on a dark mode | Documentation: [known limitations](https://learn.microsoft.com/power-apps/user/modern-fluent-design#known-limitations) |
| FY07 | Custom pages don't use the modern theme | Documentation: [modern look FAQ](https://learn.microsoft.com/power-apps/user/modern-fluent-design#2-can-i-use-the-modern-refreshed-look-in-custom-pages) |
| FY08 | Charts in the new look take a new palette and ignore custom chart colors, unless the chart's XML sets `CustomColorOverride` | Documentation: [chart controls](https://learn.microsoft.com/power-apps/user/modern-fluent-design#chart-controls) |
| FY09 | Unified Interface ignores the XML elements and attributes in the web resource of a modern theme that it doesn't know, such as the options of this repository, and logs nothing about them | Observed: recording of 9.2.26112, 2026-12 |

## Acceptance

- A screen that a coding agent builds from standard UI components can't be told apart from one that a person builds by
  hand
- Two workloads with the same theme can't be told apart by their shell
- A switch to a dark theme redraws the open main form of tickets, its grid and the shell, with no reload

## Related

- [Host services](../hosting/host-services.md): the theme service
- [Guardrails](../extending/guardrails.md): the lint rule that finds literal values and style sheets
- [Testing](../structure/testing.md): stories compared in each theme and density
- [npm package](../structure/npm-package.md): the generations of Fluent UI that Unified Interface loads (FN01)
