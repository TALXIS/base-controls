# Frontend design documents

These documents describe where the frontend will end up. Coding agents converge on them, and the pull request check
reviews every change against them.

Each topic answers one question, with the same headings: Example, How it works, Rules, How Dataverse does it,
Acceptance, Related.

<!-- F003 -->
- DO read this document before starting work on an issue or a pull request

## Start here

- [Purpose](purpose.md): why the frontend exists, who uses it, and where it will end up.
- [Principles](principles.md): the stances that decide a design question anywhere in the frontend. A principle that
  concerns one feature lives in that feature's topic.
- [Review](review.md): what a review of a pull request in the frontend checks, beyond the procedure every TALXIS
  repository shares.
- [Gaps](../gaps.md): what the code still lacks, one row for each rule or Dataverse behavior.
- [Roadmap](../roadmap.md): the order of work.
- [Using the controls](../index.md): how to use the controls as they are today.
- [Platform](https://github.com/TALXIS/metadata/blob/master/docs/platform/overview.md): the documents every TALXIS
  repository shares: the overview, the glossary, contributing and reviewing.

## Rendering

How does metadata become a screen?

- [Declarations](rendering/declarations.md): what a declaration is, such as a form or a view described as metadata, and
  why the frontend renders declarations before anyone writes code.
- [Renderers](rendering/renderers.md): how a declaration becomes a screen, the same way in every host.
- [Composite definitions](rendering/composite-definitions.md): controls made of other controls, such as a map or a
  calendar, each defined as a component instance of a configured component type.
- [Pages and navigation](rendering/pages-and-navigation.md): the shell, the pages (form, view, dashboard, control page),
  and how a person moves between them.
- [User layers](rendering/user-layers.md): how the frontend applies the changes a person made to forms and views for
  themselves, with the kernel in the browser where the server cannot.

## Hosting

Where does a UI control run?

- [Hosts](hosting/hosts.md): where a UI control runs: the Unified Interface, a code app, the TALXIS host and a test
  harness, and what stays the same in all of them.
- [Unified Interface](hosting/unified-interface.md): how a UI control takes the place of a field control or a composite
  inside Dataverse's own UI, the Unified Interface.
- [Host services](hosting/host-services.md): what a host gives a UI control: navigation, dialogs, notifications,
  sign-in, and the client API as Dataverse defines it.

## Extending

How does code extend the UI?

- [Extension levels](extending/extension-levels.md): the ways code extends the UI, from configuration to a new control,
  and which way to try first.
- [Guardrails](extending/guardrails.md): the lint rules that keep extension code within what the platform supports.

## Look

How does it look the same everywhere?

- [Design system](look/design-system.md): how every host looks the same: Fluent UI, themes, and the rules for spacing,
  color and typography.

## Data

Where do records and metadata come from?

- [Data providers](data/data-providers.md): where records and metadata come from: Dataverse, the TALXIS backend, a
  connector gateway, or in-memory sample records for stories and tests of single UI components.

## Channels

What holds beyond one screen?

- [Logic on a screen](channels/logic-on-a-screen.md): form logic that runs while a person edits, and why rules for every
  caller belong to the back end.
- [Other channels](channels/other-channels.md): how the same workload is presented in a conversation, to an agent and
  through an API.

## Structure

How is the code organized and shipped?

- [npm package](structure/npm-package.md): how the frontend ships: the npm package, its entry points, and what each
  entry point may depend on.
- [Testing](structure/testing.md): how UI controls are tested: stories, tests of single UI components, and comparisons
  with the Unified Interface.
- [Performance](structure/performance.md): the budgets a screen meets: bundle size, first render, and the cost of a
  refetch.
