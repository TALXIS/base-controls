# Direction

This document states the purpose of the repository, what it owns, its principles and the checklist for reviewing a
change. It describes the intended design; what is implemented is in the code and the issue tracker. The repository is
to be renamed `frontend`, and the package `@talxis/frontend`; the text says "the frontend".

- DO read this document before starting work on an issue or a pull request

| Document | Subject |
|---|---|
| [architecture.md](architecture.md) | Tiers, hosts, renderers, extension, look |
| [roadmap.md](roadmap.md) | Milestones in order |
| [gaps.md](gaps.md) | What the design asks for and the code does not do |

- DO use the terms of the kernel's [glossary](https://github.com/TALXIS/metadata/blob/master/docs/glossary.md), in
  prose and in the names of code. The kernel's script `eng/check-terms.mjs` checks these documents against it, with
  `--repository frontend`

The frontend is one of three repositories. The other two come first where they overlap.

| Repository | Location | Subject |
|---|---|---|
| Kernel | [TALXIS/metadata](https://github.com/TALXIS/metadata) | What solutions mean: component instances, solution layers, effective metadata, validation |
| Backend | [TALXIS/backend](https://github.com/TALXIS/backend) | The data API and the metadata API over the wire, compatible with the reference platform |
| Frontend | this repository | Rendering an application from its metadata, and the UI components for everything beyond |

The backend and the frontend together are the runtime: what an application is deployed to and does not modify, the
code a platform provides to run it. An application is the metadata and, where needed, the code in its own repository.
It reaches the runtime through declarations and the levels of extension, and changes nothing in it.

The word runtime is used for nothing smaller. The object that holds the state and the lifecycle of one control is its
controller.

## Terms

The design follows Microsoft Dataverse and its model-driven apps. Those names are used here, and wherever a
format, a protocol or an identifier has to be exact. Elsewhere the documents use the terms below.

| Term | Stands for |
|---|---|
| Reference platform | Microsoft Dataverse with its solution framework: the declarations, the data API and the metadata API the frontend is compatible with |
| First-party host | The host of model-driven apps that Microsoft ships, the Unified Interface |
| Code component contract | The lifecycle, the manifest and the context of a code component: a control built on the Power Apps component framework (PCF) |
| Client API | The Xrm client API that scripts and controls call |
| Hosted custom application | A custom application that the reference platform hosts and supplies with data access, such as a Power Apps code app |

## Purpose

The frontend renders an application from its metadata, and is the set of UI components from which anything
the metadata cannot express is built.

| Subject | Decision |
|---|---|
| Input | The metadata of an application: apps, sitemaps, forms, views, commands, control bindings, themes. The declarations of the reference platform, extended by addition only |
| Output | One look and one behavior on every screen of every application |
| Contract with what exists | The code component contract, the client API and the data API of the reference platform, supported in full at the edge. Inside, the code depends on interfaces this repository owns |
| Excluded | Interpreting solutions, access to data other than through the host, and rules that must hold for every caller |

## Rationale

A coding agent generates a front end in minutes. What it generates differs from screen to screen, carries its own
data access and its own rules, and belongs to whoever generated it. Ten such applications are ten products to
maintain.

A vendor answerable for a system needs the opposite: the same application every time, little code per application,
and an upgrade that does not break it. An application described by metadata can be rendered, checked, tested and
upgraded by the platform. An agent that assembles metadata that uses existing UI components produces an application
that can be supported. Code is for what metadata cannot say, and then it is built from the same UI components, under
the same host.

The same description serves callers that never open a screen: an API client, an agent, a conversation.

## Rationale for declarations

React makes a screen quick to write, and a coding agent makes it quicker. This section says why the frontend still puts
a declaration first and code second. It is the section of this document most open to argument, so it is long.

### A program and a description

A tree of UI components is a program. What a screen contains is known when the program runs, and only to the
browser that ran it. A declaration is data. It can be read, compared, checked, merged, translated, secured and
described without running anything. The table lists what follows from that difference.

| Question | The screen is a declaration | The screen is code |
|---|---|---|
| Does the attribute it shows exist? | Checked when the solution is built, with file and line | Found when the screen runs |
| Which screens show this attribute? | A query over metadata | A search through the source code, then reading |
| Can a customer change the vendor's form and still take the next version? | A solution layer over the form, merged by the platform | A fork, merged by hand each time |
| What happens to it when the UI component library changes its API? | Nothing. The renderer changes | Every call site is rewritten |
| Does it run in the first-party host and in the TALXIS host? | Both render the declaration | In the host the code was built for |
| Is a rule on it enforced for a call to the API? | A constraint declared in the metadata is enforced by the back end. Behavior of a form stays on the form and is known as such | The rule is in the UI component and does not hold for other callers |
| Can an agent be told what a user can do here? | The declaration is the answer | The agent runs the screen in a browser and interprets what is drawn |
| Can it be used in a conversation? | Rendered as questions and results from the same declaration | Written again |
| How is it tested? | Scenarios address fields and commands by their names in the metadata | Selectors written for each screen |
| Does it look like the other screens? | It cannot look different | Where its author kept to the conventions |
| Can one person, or an agent on their behalf, rearrange it? | A personal layer, removed by deleting it | A build and a deployment |
| Who owns it in three years? | The platform | Whoever generated it |

### Cost

A declaration says only what its schema allows. A new idea does not fit until the schema is extended, and extending
it takes longer than writing the UI component once. A declaration is also one step away from what is drawn, which makes
a rendering defect harder to trace.

That cost is paid once, in this repository. Code costs every application that contains it, at every upgrade.

### Role of React

Every declaration is rendered by UI components from this repository. Declarations are built on composition in
React and do not replace it.

| Use of composition | Detail |
|---|---|
| Design of a new UI component | It is designed, tried and shown as a composition. Nothing is declared before it has worked as one |
| The free mode of every composite and the last level of extension | What a declaration cannot say is written with the same UI components, under the same host |
| The renderers | They are built by composition |

A concept starts as a composition. Once it has proved itself it gets a composite definition: the data in its API, with a
JSON schema. From then on applications declare it, and composition stays for what is not data
([composite definitions](architecture.md#composite-definitions)).

### Declarations of the reference platform

The reasons for keeping FormXml, saved queries and sitemaps do not depend on how the formats are designed:

- the applications that exist are written in them and run today
- the first-party host renders them, so an application adopts the frontend one control at a time and can leave the same
  way
- validation, layering, deployment, tools and people for them exist
- a second format for a form means two forms

Their formats stay at the edge. A reader turns FormXml into the typed composite definition the form composite takes, and
no UI component handles XML. The same holds for the client API and the Web API: they are supported in full at the edge
and kept out of everything else, so that a protocol the project controls can be added later ([principle
4](#4-external-contracts-at-the-edge)). Where the reference platform declares nothing, for a task plan, a map or the
setup of a list, the frontend defines the declaration, as a component type of the kernel's open meta model.

### Work done by agents

An agent asked to change a screen changes its declaration, where the declaration can express the change. The edit is
small, checked by the kernel within a second and reviewed as data. An agent that writes a React screen instead
produces code that somebody owns from then on. The guidance, the tools and the checks of this repository lead an
agent to the first and require a decision for the second.

## Ownership

| Concern | Owner |
|---|---|
| Field controls, forms, grids and other dataset controls, the command bar | frontend |
| Pages: form, view, dialog, dashboard, control page | frontend |
| Shell: layout, navigation from the sitemap, app switching, notifications, panels | frontend |
| Host services: the context of the code component contract and the client API over a back end, loading of controls and scripts, routing | frontend |
| The look: tokens, themes, density, layouts | frontend |
| Data access in the browser: records, datasets, data providers, building FetchXML, formatting | frontend |
| Reading metadata in the browser, through one metadata provider interface | frontend |
| Guardrails for code that extends the frontend: public API, lint rules, guidance for agents | frontend |
| The TALXIS host: shell, pages and host services assembled into one static website | frontend |
| Forms, views, sitemaps, apps, commands and themes as component instances; their validation, layering and merge | kernel |
| Declared rules that hold for every caller, and the application contract | kernel declares, back end enforces |
| The data API, the metadata API over the wire, security, sign-in, files | back end: the reference platform or the backend |
| One deployment of a host: its addresses, identity provider and tenant settings | the application that deploys it |
| Scaffolding, command line, design and prototype tools | their own repositories |
| Acceptance test step bindings | [TALXIS/testkit](https://github.com/TALXIS/testkit) |

Three rules follow from the table.

- DO render in this repository only. A tool that shows an application, a prototype included, uses the shell and the
  UI components from here and contains no renderer of its own
- DO reach data and metadata through host services. A UI component contains no address, no token and no HTTP request
- DO NOT put into the frontend a rule that an API client or an agent would have to obey as well. It is declared in the
  metadata and enforced by the back end; the frontend shows it

## Principles

### 1. Declarations first

A screen that can be declared is declared.

- DO render all of an application from its metadata with no code written for that application: navigation from the
  sitemap, forms from FormXml, views from saved queries, commands from their declarations, the look from a theme
- DO use the declarations of the reference platform as they are. An extension is an addition that the first-party host
  ignores, such as a control parameter, never a second format for something the reference platform already describes
- DO NOT introduce a file or an entity that describes an application beside its component instances
- DO treat every callback that hands a UI component what a declaration already says as a gap in the renderer
- DO give every composite a declarative entry: it takes a composite definition and its control binding and needs
  nothing else
- DO keep the formats of the reference platform at the edge. A reader turns a format into the typed
  composite definition a composite takes; no UI component handles XML
- DO introduce a concept that the reference platform does not declare as a composition first. Once it has proved
  itself, give it a composite definition and declare it as a component type of the kernel's open meta model

Test: an application made only of component instances renders completely, in every host, with no code of its own.

### 2. One look

The frontend prescribes how an application looks, without exception.

- DO draw the same thing the same way on every screen, in every application and in every host
- DO take every color, size, space and font from tokens. A UI component has no literal of its own
- DO express what a customer may change as a theme: brand colors, logo, navigation layout, density. A theme is a
  component instance of a declared component type, not code and not a style sheet
- DO NOT offer styling for one screen. A need for it is a missing option of the theme or a missing UI component
- DO treat accessibility, keyboard use and localization as part of the look, with the same rule: built once, in the
  UI component
- AVOID a custom style sheet. Where a host allows one it is outside what is supported

Test: a screen built by an agent from standard UI components cannot be told apart from one built by hand.

### 3. Host and UI component

A UI component gets everything from the page it runs in: navigation, data, metadata, dialogs, formatting, settings, the
theme. It reimplements none of it.

- DO let the host provide these as services, through interfaces this repository owns
- DO NOT read a global, test for a particular host or branch on one inside a UI component
- DO implement the services once, in this repository, over data providers, a metadata provider and a transport that
  can be replaced
- DO use the existing name for an existing thing in code and in the public API: the names of the code component
  contract, of the client API and of the reference platform's entities and messages. A new name needs a reason

Test: a control moved between the first-party host, the TALXIS host and a test harness needs no change.

### 4. External contracts at the edge

The code component contract, the client API and the data API of the reference platform are the contract with what exists
today: the first-party host, controls already written, the back ends that exist. They are stable and documented, and
they are supported in full. Inside, the code does not depend on them.

| Knowledge | Lives in |
|---|---|
| The lifecycle, manifest and parameters of a control | Control entry points and the control loader |
| The client API | Its implementation over the host services, offered to scripts and to controls written for it |
| The Web API, its annotations, FetchXML as text | The data provider for the reference platform and its transport |
| The metadata shapes and requests of the reference platform | The metadata provider for the reference platform |
| FormXml, view layouts, sitemap and command XML | Readers that produce typed models of them |

- DO depend everywhere else on what this repository owns: the records, attributes and types of the data tier, a query
  in the data tier's own model, typed composite definitions, host services as interfaces
- DO build the context of the code component contract and the client API from the host services, not the services from
  them
- DO support the contracts completely at the edge: a control in the first-party host, a control somebody else wrote
  running here, a request to a back end of the reference platform
- DO let a second protocol, one the project controls, be added as a transport, a data provider and a
  metadata provider, with no change to a composite, a page or the shell
- DO NOT let a type of the code component contract or of the client API appear in the signature of a composite, a page
  or the shell

Test: a data provider for a back end that does not speak the protocol of the reference platform is added, and nothing
above the data tier changes.

### 5. Levels of extension

There are six ways to build a screen. Each costs more to own than the one before.

| Level | What is written | Made of |
|---|---|---|
| 1 Declared | A form, a view, a sitemap, an app, a command, a theme | Metadata |
| 2 Configured | A standard control chosen for an attribute, a subgrid or a view, with parameters | Metadata |
| 3 Extended | A standard control changed through its own extension model: slots, hooks, modules | Code, shipped as a control |
| 4 Custom control | A new control bound to an attribute or a dataset | Code, shipped as a control |
| 5 Control page | A control as a whole page, with or without the navigation and command bar of the host | Code, shipped as a control |
| 6 Custom application | A layout of its own, built from the same UI components on the same host services | Code |

- DO use the lowest level that meets the requirement, and state the reason for each level above the second in the
  pull request
- DO keep to principle 3 at every level. Code at level 6 still gets navigation, data and the theme from the host
- DO make moving one level up small: a cell before a section, a section before a tab, a tab before a page
- DO NOT skip levels because code is quick to generate. The cost is in owning it
- DO resist levels 3 to 6 as the party answerable for the system. They exist so that nothing is impossible, and they
  are the exception

Test: for any screen, the level of everything on it can be listed by a tool.

### 6. Same UI component in every host

- DO ship a UI component so that it runs as a control in the first-party host, in the TALXIS host, in a
  custom application and in a test harness, from one code base
- DO keep the hosts identical in look and behavior where both render the same declaration. A difference is a defect
  or a documented limit of one host
- DO build prototypes from the real UI components on sample data. A prototype that looks different from the product
  misleads
- DO make every field control and every composite bindable in the first-party host in place of the first-party ones:
  for an attribute, for a subgrid or a view, for a form, for a page
- DO let an application that runs in the first-party host adopt the frontend one control binding at a time. A
  replacement is a control binding in the metadata, level 2, and is undone the same way
- DO NOT require a move to another host for the use of a UI component
- DO use what the first-party host makes possible, whether its vendor documents it or not, and mark where the
  documentation does not cover it ([replacement](architecture.md#replacement-in-the-first-party-host))
- DO keep a hosted custom application among the hosts. A custom application is the last level of extension, and it is
  also the first thing many people coming from the reference platform will build; it uses the same UI components and
  host services

Test: one acceptance test passes against every host that renders the declaration. An application in the first-party host
with everything replaceable replaced looks and behaves as it does in the TALXIS host.

### 7. Any back end

- DO reach a back end through a data provider and a metadata provider. The first ones speak the data API and the
  metadata API of the reference platform, which the reference platform and the backend both answer
- DO run unchanged against the reference platform, against the backend and against in-memory data and
  metadata providers with sample data
- DO read metadata through one metadata provider interface. A service that composes metadata for one host is an
  optimization behind that interface, not the contract
- DO offer a data provider over the connector gateway of the planned connectors repository, so that an application
  reads and writes another system's data with no back end of ours. What a caller may do is decided in the gateway
- CONSIDER data providers for other data sources: a protocol of the project's own, an API of a customer. A rule on
  such data is still the back end's to enforce
- DO NOT parse solution files, merge solution layers or validate declarations in the browser. A form arrives from the
  API as the kernel resolved it
- DO follow changes: when the metadata changes, a running application refetches the changed component instances and
  keeps the route, the open record and what the user typed

Test: a host pointed at a local back end renders an application from its source files on disk, and a changed label
appears without a reload.

### 8. No rule only on a screen

- DO show rules without owning them. Required, read-only, visible, valid and allowed come from the metadata and the
  back end
- DO tell a constraint on data from behavior of a form. A constraint holds for every caller and the back end enforces
  it. What the reference platform applies on a form only, such as a business-required attribute, is presentation
  until it is declared as a constraint
- DO prefer a declared rule to a script. Form scripts and command scripts are supported for compatibility and are the
  last choice
- DO keep the structure of a screen available as data: which fields, commands and views a user has in front of them.
  An agent or a conversation is given the same application from the same description
- DO keep stable, documented automation names on every UI component, so that a test or an agent addresses a field or
  a command by its name in the metadata

Test: what a user can do on a screen can be listed and done without the screen.

### 9. Use by agents

Most code that uses the frontend will be written by coding agents.

- DO keep a public API that is small, typed, documented with a runnable example for each entry and stable across
  minor versions
- DO offer each composite in more than one mode: a strict one that takes a composite definition and switches, and a
  free one that exposes the UI components it is made of. Guidance and tooling for agents point at the strict mode
- DO check code that extends the frontend with lint rules that ship with it: public entry points only, no styling past
  the tokens, no global access, no data access past the host
- DO make a bypass explicit and visible in review. Code that bypasses a check is outside what the vendor supports on
  upgrade
- DO ship the guidance for agents with the version it describes, and check it against the code
- DO have an agent that changes an application produce a declaration where one can express the change, and code only
  for the rest
- DO express a change made at run time, for one person or by an agent on their behalf, as a personal layer that can
  be inspected and removed. Nothing is generated or deployed for it

Test: an agent that follows the shipped guidance produces code that passes the shipped rules. Asked to rearrange a
screen, it produces a change to a declaration.

### 10. One package, in tiers

- DO ship one package with one version. Entry points separate what an application pays for; tiers separate what
  code may know
- DO put a heavy or separately licensed dependency behind its own entry point
- DO name entry points by kind, not by control: fields, composites, data, ui, pages, shell, host, pcf, testing. A
  composite has one path under `composites/`, and a new control adds no entry point at the first level
- DO enforce the tiers by a check: a lower tier never imports a higher one
- DO NOT split a package to express a boundary. A second package is justified by a different license, a different
  release cadence or a consumer that must not receive the rest
- DO delete what a consolidation replaces, in the same change

Test: an application that uses only field controls loads no grid, no chart and no map.

### 11. Operation

- DO prefer the application with fewer customizations. It is cheaper to run, to support and to upgrade
- DO let an application take a new version of the frontend without a change to its metadata
- DO version by the public API. A breaking change comes with the rewrite for consumers, preferably automated
- DO NOT generate a project into a customer's repository for what the shell can render from metadata
- DO NOT let an application modify the runtime: no patched copy of the frontend, no import past the public API, no
  change to the shell. It gets a fix or a feature by taking a new version

Test: an application at level 1 or 2 moves to a new version with no work.

## Review checklist

The description of a pull request states the following, where it applies.

| # | Subject | Statement | Principle |
|---|---|---|---|
| 1 | Declaration | Whether the change lets something be declared that needed code before, or the reverse | 1 |
| 2 | Format | Whether it reads the declaration of the reference platform as it is; an addition is named | 1 |
| 3 | Look | Whether every value it draws with comes from tokens, and whether any screen can now differ from another | 2 |
| 4 | Host | Whether a UI component gained knowledge of a host, a global or an address, or a composite a type of the code component contract or of the client API | 3, 4 |
| 5 | Level | The level of extension it adds to or serves | 5 |
| 6 | Hosts | The hosts it was run in | 6 |
| 7 | Back end | Whether it works against in-memory data and metadata providers and against a back end other than the reference platform | 7 |
| 8 | Rule | Whether it adds a rule that an API client would not see | 8 |
| 9 | Public API | What it adds to, changes in or removes from the public API, with the rewrite for consumers | 9, 11 |
| 10 | Agent | Whether the guidance for agents and the lint rules were changed with it | 9 |
| 11 | Tier | The tier it belongs to, and what an application that does not use it now loads | 10 |
| 12 | Scope | Whether it belongs in the kernel or the back end instead | Ownership |
