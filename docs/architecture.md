# Architecture

This document describes the intended structure of the frontend: its tiers, what a host is, how declarations become
screens, how code extends them, and the look. The principles are in [direction.md](direction.md). The extension model
of a single control, with its vocabulary (controller, module, UI part, service, hook, slot, surface, adapter), is in
the guidance for agents that ships with the npm package and is not repeated here.

## Structure

From the top down:

| Tier | Holds |
|---|---|
| Hosts, test harness | The first-party host, the TALXIS host, a code app (hosted or not), the local host; the test harness |
| Host services | Data, metadata, navigation, control and script loading, routing, and the client API built from them |
| Shell | Layout, navigation, switching between app modules, notifications, panels |
| Pages | Form page, view page, dialog, dashboard, control page |
| Composites | Form, dataset control, grids, command bar, map, gantt |
| Fields | One field control for each attribute type |
| UI | Drawing only: takes props and knows nothing else |
| Data | Records, datasets, data providers, FetchXML, formatting, the metadata provider |
| Theme, labels | Tokens and themes; texts and their languages |
| Core | The internals of a control: hooks, services, events, state |

A tier imports from the tiers beneath it and never from one above. A check in the build enforces this rule.

| Tier | May know | May not know |
|---|---|---|
| core, theme, labels | Nothing of the reference platform | Anything above |
| data | Its own records, attributes, TypeScript types and queries. The protocol of the reference platform only inside its data providers and its metadata provider | Any UI component, any host |
| ui | Tokens and its own props | Data, metadata, the context of the code component contract |
| fields | The data tier; the code component contract at the entry point of a control | Forms, grids, pages |
| composites | Fields, data, the declaration they render | Pages, the shell, a host |
| pages | Composites, the page input | The shell, a back end |
| shell | Pages, the sitemap, the app module | A back end |
| host services | Everything beneath, and one transport | A particular deployment |

- DO keep knowledge of a particular host out of every tier beneath host services. The first-party host supplies its own
  shell, pages and host services; the tiers from composites down run inside it as controls
- DO NOT let a composite fetch what a page should hand it, or a page what the host should hand it

## Hosts

A host is the page a UI component runs in. It provides the context of the code component contract and the client
API. A test harness is not a host: it runs UI components in tests over the host services of this repository and
in-memory data and metadata providers, with no shell, no pages and no back end.

| Host | Shell and pages | Host services | Back end |
|---|---|---|---|
| First-party host | Its own | Its own | The reference platform |
| TALXIS host | From this repository | From this repository | The reference platform or the backend, behind the deployment's own gateway |
| Code app | Its own layout, pages from this repository where wanted | From this repository | The same as the TALXIS host |
| Hosted code app | Its own layout, as a code app | From this repository, mounted by the code app | The reference platform, through the Power Apps client library for code apps |
| Local host | From this repository | From this repository | The backend on the same machine, or in-memory data and metadata providers |

- DO build the TALXIS host and the local host from the same shell, pages and host services. Each of the two adds its
  addresses, its sign-in and its deployment, and nothing a user sees
- DO give a code app and the test harness the same host services, those of this repository. The shell is not required of
  them: a code app has its own layout, and the test harness has none
- DO NOT write a second shell for prototypes, demos or tests. The local host is the same product as the TALXIS host, on
  another back end
- DO keep a hosted code app working as a host. It is not the first choice for building a workload, and it is where
  someone who comes from the reference platform starts: the same UI components, the same host services with a transport
  over the Power Apps client library for code apps, TypeScript types generated from the same metadata
- DO NOT make a hosted code app write its own context of the code component contract, or its own stand-in for the client
  API. It mounts the host services of this repository
- DO offer host services through interfaces of this repository, and build the context of the code component contract and
  the client API from them, for controls and scripts written for the first-party host: `context.webAPI`,
  `context.navigation`, `context.utils`, `context.formatting`, `context.userSettings`, `context.resources`,
  `context.mode`, `context.fluentDesignLanguage`, and `Xrm.WebApi`, `Xrm.Navigation`, `Xrm.Utility`, `Xrm.App`,
  the form context
- DO say what a host does not implement. A call that is not implemented fails with an error that names the call; it
  never returns nothing
- DO keep additions to the client API in one namespace of their own, documented, and absent from UI components
  meant to run in the first-party host

### Replacement in the first-party host

The first-party host lets a control be bound where the host would draw its own. The frontend uses that to replace what
the first-party host draws, one piece at a time, in a workload that stays in the first-party host.

| Replaced | Bound as | Declared in | Vendor's documentation |
|---|---|---|---|
| The control of an attribute | A field control | The form | Covers it |
| A subgrid or the grid of a view | A dataset control | The form, or the control configuration of the entity | Covers it |
| The body of a form | The form composite as one control on a form that holds nothing else. The host's form still loads and saves the record and keeps its command bar | The form | Does not cover it |
| A page | A control opened as a page | The sitemap entry or the navigation call | Does not cover it |
| Navigation, command bar, dialogs of the host | Not replaceable there | Available in the TALXIS host | |

- DO use what the first-party host makes possible, whether Microsoft documents it or not. Waiting for documented
  support is not a reason to keep a piece that the first-party host draws
- DO mark a technique Microsoft's documentation does not cover, as in the table, and keep a test for it against the
  first-party host, so that a change in that host is noticed
- DO have a fallback where one exists: a control that the host will not open as a page is placed on a page the host
  does open

- DO deliver the controls of the frontend as a solution as well as in the npm package, so that an environment registers
  them and a control binding can name them
- DO make a replacement equal in behavior to what it replaces before it is offered, and better where the frontend's
  design differs. A difference is documented with the control
- DO keep a replacement free of code in the workload: the control binding and its parameters are all there is
- DO report, for a workload, which pieces of its screens the first-party host still draws. When none are left, the
  workload runs in the TALXIS host unchanged

### Host services

| Service | Responsibility |
|---|---|
| Transport | The only code that sends a request. The first transport speaks the data API and the metadata API of the reference platform; others can be added, an in-memory one among them |
| Data | Data providers over a transport: records, queries in the data tier's own query model, actions, files. `Xrm.WebApi` and `context.webAPI` are offered from the data provider for the reference platform |
| Metadata | Entities, attributes, forms, views, app modules, sitemaps, commands, control manifests, through one metadata provider interface with a cache that follows changes of metadata |
| Navigation | `Xrm.Navigation` and `context.navigation`: pages, dialogs, panels, lookups, errors. A page input is the route |
| Control loader | Resolves the control of a cell or a view to an implementation, reads its manifest, builds its context and parameters, loads its bundle and resources |
| Script loader | Loads the script libraries a form or a command names and runs their handlers with the form context, isolated from the host |
| Settings | User settings, languages, formatting, organization settings, environment variables |
| Theme | Resolves the theme of the app module into tokens and into `fluentDesignLanguage` |

## Declarations and renderers

| Declaration | Renderer | Notes |
|---|---|---|
| App module | Shell | Which sitemap, which component instances, which theme |
| Sitemap | Navigation | Areas, groups, subareas; each subarea is a page input |
| Form, as FormXml | Form composite, on a form page or in a dialog | Header, tabs, form columns, sections, form rows, cells, footer; events and script libraries; every kind of form |
| Control binding in a form cell or a view | Control loader | The class identifier or the custom control name selects the control; its parameters come from the declaration |
| View, as a saved query | Dataset control, on a view page or as a subgrid | Query and layout; quick find, lookup and associated views; personal views |
| Commands declared in metadata | Command bar | Buttons, flyouts, rules; on a form, a view, a subgrid and the app module |
| Dashboard | Dashboard page | |
| Chart | Chart control | |
| Theme | Theme service | |
| Labels | Labels | Every text a UI component draws, in the languages of the user |

- DO resolve the control of a cell from the declaration: the control the form names, else the standard control of
  the attribute type. A cell without an attribute, such as a subgrid, a quick view or a web resource, is resolved the
  same way
- DO render a declaration the frontend does not support as a visible placeholder that names it, and report it. Nothing
  is dropped silently
- DO keep one implementation of each renderer. Two generations of one composite coexist only for the length of a
  migration, and the older one is not exported
- DO accept the form as the data API delivers it. The typed reader of FormXml in this repository reads that one
  document; it neither validates it nor merges solution layers

## Composite definitions

A composite definition is the data in a composite's API: its structure, its switches, the entities, attributes and
views it shows, and the names of the code it uses. It has a JSON schema. The strict mode of a composite takes a
composite definition and nothing else.

| Carrier | Used when | Example |
|---|---|---|
| A component instance of the reference platform | The reference platform declares the concept | A form as FormXml, a view as a saved query, navigation as a sitemap |
| Parameters of a control binding | The composite definition is small and belongs to one place of use | The switches of a grid on a subgrid |
| A component instance of a configured component type | The reference platform declares nothing for it, or the composite definition is shared, layered or large | A task plan, the views and modules of a list |

- DO publish, for every composite, the JSON schema of its composite definition, generated from its TypeScript types
  and shipped with the npm package
- DO register each schema with the kernel as a configured component type. The kernel then reads the component instances
  of that configured component type, checks them against the schema and against the entities and attributes they name,
  merges their solution layers, and serves them as it does a form or a view: as records of their entity through the data
  API, projected from the effective metadata
- DO keep a composite definition free of code. It names a slot implementation, a hook or a module by a registered name,
  and the code behind the name ships as a control
- DO keep composition and composite definition equivalent. What the strict mode renders from a composite definition
  can be written as a composition in the free mode, and a composition that uses only data can be written out as a
  composite definition
- DO NOT carry a composite definition as text inside a parameter of a control binding once the composite definition is
  shared, layered or large. Nothing checks JSON in a string
- DO express a change made for one person, or by an agent on their behalf, as a user layer over the
  composite definition. It can be inspected, switched off and removed

One composite definition serves a person, as rendered UI components; an agent, as the description of what the screen
holds and allows; a test, as the names it addresses; and a conversation.

| Composite | Data in its API | Carrier to aim for |
|---|---|---|
| Form | Tabs, form columns, sections, fields, events | The form component instance of the reference platform |
| List | Views with their dataset columns, grouping and data source; switches; modules with their parameters | The saved query for query and layout; a component instance of a configured component type for the rest |
| Grid | Switches, sizes, modules | Parameters of the control binding |
| Task plan with its chart | Its grid columns and settings | A component instance of a configured component type |
| Map | The attributes that hold a position, the map service | Parameters of the control binding |
| Command bar | Commands and their rules | The commands as the reference platform declares them |
| Theme | Brand colors, regions | The theme component instance |
| Labels | Texts by language | Localized labels |
| What a user left behind | Selected view, grid column widths, filters | A user layer |

The table is a starting point, to be worked out with whoever maintains each composite.

## Pages and navigation

A page is addressed by a page input, a TypeScript type this repository owns: a record, a list, a dashboard, a web
resource, a custom page, a control. A page input covers what `Xrm.Navigation.navigateTo` accepts, and the host services
map the navigation calls of the client API to it.

- DO make the page input the only way to open a page, from a sitemap entry, a command, a script or a link. The
  address in the browser is that input
- DO open the same page as a main page, a dialog or a side pane from one implementation
- DO let a page be shown without the navigation and command bar of the host, as an option of the navigation call and
  of the sitemap entry, for a control that fills the screen
- DO NOT carry feature switches in an address that the declaration can carry

## Extension

The levels of extension are in [direction.md](direction.md#5-levels-of-extension). This section says how each is
reached.

| Level | Where the change is written | How the host finds it |
|---|---|---|
| 1 Declared | A component instance | The data API, as a record of its entity; the metadata API for entities and attributes |
| 2 Configured | A control binding with parameters, in a form or a view | The control loader |
| 3 Extended | A control that wraps a standard composite and uses its slots, hooks and modules | Registered as a control; bound at level 2 |
| 4 Custom control | A control with a manifest | The same as level 3 |
| 5 Control page | A control opened as a page | A page input |
| 6 Code app | A code app that mounts the host services and composes UI components | Its own entry point |

- DO ship code at levels 3 to 5 as a control with a manifest, so that every host, the first-party one included, loads
  it the same way and the metadata says where it is used
- DO expose the UI parts of a composite as slots, with the default implementation of each UI part exported, so that
  replacing one UI part does not mean copying the rest
- DO give each composite two modes of entry

| Mode | Takes | Gives up |
|---|---|---|
| Strict | A composite definition, control bindings, switches for features | Access to the UI parts |
| Free | The same UI parts, composed by the caller | Nothing |

- DO point guidance, examples and tooling for agents at the strict mode
- DO keep everything not exported from a documented entry point private, and check that it stays private

### Guardrails

Lint rules that ship with the npm package and run in the consumer's build and in pull request checks.

| Rule | Purpose |
|---|---|
| Imports only from documented entry points | The public API stays the public API |
| No color, size, space or font outside the tokens; no style sheet | One look |
| No `window`, no global `Xrm`, no request outside the host services | A UI component runs in every host |
| No test for a particular host | The same |
| No rule on data that the metadata could declare | Every caller sees one behavior |
| A level of extension above the second carries a stated reason | Code is the exception |

- DO give every lint rule a code with the prefix `TXF`, so that a finding is matched by its code and never by its text
- DO make a suppression of a lint rule carry a reason and show in review
- DO report, for a workload, the level of every screen and every suppression. An upgrade of the frontend is supported
  for what passes the lint rules

## Look

| Subject | Decision |
|---|---|
| Tokens | Every drawn value is a token: color, typography, space, size, radius, elevation, motion. UI components reference tokens, never literal values |
| Theme | A component instance of a configured component type that sets brand colors, logo, favicon, navigation layout, density and content width. It resolves to tokens once, in the theme service |
| Regions | The regions of the shell: navigation, command bar, page, form header, panel. A theme colors a region; a UI component reads which region it is on |
| Layouts | A fixed set of shell layouts and page layouts, chosen by declaration |
| Density | A setting of the theme and of the user, not of a UI component |
| Icons | One set, by name |
| Texts | Through labels, in every language the frontend supports; a consumer adds or rewords a text, it does not edit a UI component |
| Accessibility | Keyboard, focus, contrast and screen reader support are qualities of each UI component and are tested in it |

- DO make a UI component work in any region and in a dark theme. A UI component assumes no background
- DO apply a change of theme to a mounted screen completely
- DO keep one generation of the design system in a browser page. Where a host supplies another generation, the theme
  service maps it
- DO verify the look by comparing rendered Storybook stories, in each theme and density, on every change

## Data and metadata

- DO read and write records through data providers. A data provider owns its protocol: the data provider for the
  reference platform turns a query into FetchXML or OData and an answer into records, and nothing above it sees either
- DO keep the data provider interface free of any one protocol, so that a data provider is written for an API of a
  customer, for a protocol of TALXIS's own, or for a connector
- DO provide a data provider over the connector gateway of the planned connectors repository, usable in a workload that
  has nothing else from TALXIS. Data that should obey the workload's rules is better reached through the back end, which
  can present a remote data source as a virtual entity
- DO provide in-memory data and metadata providers that answer the same queries and metadata requests as every
  other data provider and metadata provider, over sample records. Stories, tests and prototypes use them
- DO provide a stand-in for the protocol of the reference platform beneath its data provider: it evaluates FetchXML and
  OData and answers in the reference platform's shapes. It serves tests of that data provider and controls written
  against the client API, and nothing else depends on it
- DO read metadata through the metadata provider. An implementation exists for the data API and the metadata API of the
  reference platform; one that uses a composed service of a deployment is an optimization with the same results
- DO cache metadata by metadata version and refetch what changed when the back end reports a change of metadata. A
  running screen keeps its route, its record and its unsaved input
- DO NOT keep a second description of entities, forms or views in the frontend. Sample data is data; it comes as a
  data package, the format of Dataverse's Configuration Migration tool

What the frontend asks of a back end is listed, request by request, in the reference of
[TALXIS/backend](https://github.com/TALXIS/backend).

## Logic on a screen

| Kind | Standing |
|---|---|
| Constraints on data: what is valid, allowed and required of every caller | Declared in metadata and enforced by the back end. The frontend shows them and may check early |
| Behavior of a form: visible, read-only, default, required on the form | Rendered from metadata. The reference platform applies these on a form only; one that must hold for every caller is declared as a constraint |
| Command rules | Evaluated by the command bar from their declarations |
| Form scripts and command scripts | Loaded and run for compatibility, with the form context. The last choice for new work |
| Logic inside a custom control | Allowed for presentation. A rule about data belongs in the metadata |

- DO run scripts isolated from the host's own global variables
- DO report, for a workload, the logic that exists only in scripts and controls. Other callers will not have it

## Other channels

A person at a screen is one caller among several.

- DO expose, for the page a user is on, its structure as data: fields with their state, commands with their
  availability, views with their dataset columns
- DO give every field, command, tab and view a stable automation name taken from the metadata, present in the
  rendered page, for tests and for agents
- DO keep the step bindings of [TALXIS/testkit](https://github.com/TALXIS/testkit) passing against
  every host. A scenario written once runs on all of them
- CONSIDER rendering the same declarations in a conversation: a form as questions, a view as a result, a command as an
  action. Such a conversation is rendered from the workload contract of the kernel, not from the screen

## Packaging

- DO publish one npm package, `@talxis/frontend`. Entry points by kind: the root for the React contexts, theme and
  labels; `fields`, `ui`, `data`, `pages`, `shell`, `host`, `pcf` and `testing`; one path for each composite under
  `composites/<name>`, with an engine or separately licensed code one level below it, such as
  `composites/grid/enterprise`. A data provider has its own path under `data/<provider>`
- DO make the first level a fixed list. A new control or data provider adds a path below it, never a new path at the
  first level
- DO take React and the design system as peer dependencies, in the npm package versions the hosts supply
- DO keep the source code of every tier in this repository. Nothing is consumed as a prebuilt archive
- DO ship the guidance for agents, the lint rules and the label resources in the npm package
- DO state the license of each entry point and of what it depends on. A dependency that needs a license or an API key
  takes it from the host

## Testing

| Kind | Proves |
|---|---|
| Unit tests of the data, core and host services tiers | Behavior without a browser |
| UI component tests on in-memory data and metadata providers | A composite renders a declaration and reacts to input |
| Rendered Storybook stories compared by image | The look, in each theme and density |
| Acceptance scenarios | The same behavior in every host |
| A consumer build of the packed npm package | It installs and its documented entry points resolve |
