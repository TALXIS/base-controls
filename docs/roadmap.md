<!-- F401 -->
# Roadmap

This document lists the milestones by which the [direction](design/README.md) is reached, in order: what each adds and
its exit criteria. It carries no dates and no status. What each milestone still lacks is in [gaps.md](gaps.md); work
in flight is in the issue tracker.

<!-- F002 -->
The repository is to be renamed `frontend`, and the npm package `@talxis/frontend`; these documents call the repository
"the frontend".

<!-- F403 -->
Milestones 1 to 4 build on each other. Milestones 5 to 9 are ordered by what they depend on and can overlap.

<!-- F404 -->
## 1. One npm package that installs

<!-- F410 -->
## 2. Rendering of declarations

Scope:

- the form composite complete: header, footer, every kind of cell, controls chosen by the declaration, events and script
  libraries, form selection
- a view rendered from a saved query, as a view page and as a subgrid
- the command bar from commands declared in metadata
- navigation from a sitemap, and the shell from the app module

<!-- F415 -->
## 3. Host services and shell

Scope:

- the context of the code component contract and the client API implemented over a replaceable transport
- the control loader and the script loader
- shell and pages, taken from the TALXIS host and freed of its addresses, sign-in and global variables
- an in-memory data provider that evaluates queries over sample records, and an in-memory metadata provider

<!-- F422 -->
## 4. Any back end

Scope:

- the metadata provider over the data API and the metadata API of the reference platform
- the transport against the backend, [TALXIS/backend](https://github.com/TALXIS/backend)
- data provider and metadata provider interfaces free of the wire shapes of the reference platform
- following changes of metadata

<!-- F427 -->
## 5. One look

Scope:

- tokens under every UI component
- the theme as a component instance of a configured component type: brand, logo, navigation layout, density, width
- every UI component in any region, light and dark
- rendered Storybook stories compared on every change

<!-- F432 -->
## 6. Guardrails

Scope:

- the lint rules of [guardrails.md](design/extending/guardrails.md), shipped in the npm package
- a strict mode for every composite
- guidance for agents checked against the code
- a report of the levels of extension and the suppressions of a workload

<!-- F436 -->
## 7. Current platform libraries

Scope:

- the npm package versions of React and of the design system that each host supplies, the current ones included
- one generation of the design system in a browser page

<!-- F439 -->
## 8. Other channels

Scope:

- the structure of the current page as data
- stable automation names for fields, commands, tabs and views
- rendering of declarations in a conversation

<!-- F443 -->
## 9. Declared composites

Follows milestone 6, and needs configured component types in the kernel.

<!-- F444 -->
Scope:

- the JSON schema of the composite definition of every composite, published with the npm package
- those schemas registered with the kernel as configured component types
- the strict mode of each composite rendering a component instance of its configured component type
- a change for one person as a user layer
