# Purpose

Why the frontend exists, who uses it, and where it will end up.

<!-- F016 -->
The frontend renders a workload from its metadata, and is the set of UI components from which anything the
metadata cannot express is built.

<!-- F017 F018 F019 F020 -->
| Subject | Decision |
|---|---|
| Input | The metadata of a workload: app modules, sitemaps, forms, views, commands, control bindings, themes. The declarations of the reference platform, extended by addition only |
| Output | One look and one behavior on every screen of every workload |
| Contract with what exists | The code component contract, the client API and the data API of the reference platform, supported in full at the edge of the frontend. Behind that edge, the code of the frontend depends on interfaces this repository owns |
| Excluded | Interpreting solutions, access to data other than through the host, and rules that must hold for every caller |

<!-- F021 -->
A coding agent generates a front end in minutes. What it generates differs from screen to screen, carries its own
data access and its own rules, and belongs to whoever generated it. Ten such front ends are ten products to
maintain.

<!-- F022 -->
A vendor answerable for a workload needs the opposite: a workload built the same way every time, little code per
workload, and an upgrade that does not break it. A workload described by metadata can be checked and tested by the
kernel's tools, and rendered and upgraded by the runtime. An agent that assembles metadata which uses existing
UI components produces a workload that a vendor can support. Code is for what metadata cannot say, and that code is
built from the same UI components, under the same host.

<!-- F023 -->
The same metadata serves callers that never open a screen: a program that calls the API, an agent, a conversation.
