# Principles

The stances that decide a design question anywhere in the frontend. A principle that concerns one feature lives in that
feature's topic.

<!-- F057 -->
- DO keep all rendering in this repository. A tool that shows a workload, a prototype tool included, uses the shell and
  the UI components of this repository and contains no renderer of its own

<!-- F060 -->
## 1. Declarations first

A screen that can be declared is declared.

<!-- F069 -->
## 2. One look

The frontend prescribes how a workload looks, without exception.

<!-- F077 -->
## 3. Host and UI component

A UI component gets everything from its host, the page it runs in: navigation, data, metadata, dialogs, formatting,
settings, the theme. It reimplements none of it.

<!-- F083 -->
## 4. External contracts at the edge

The code component contract, the client API and the data API of the reference platform are the contract with what exists
today: the first-party host, controls already written, the back ends that exist. The rest of the code of the frontend
does not depend on them.

<!-- F091 -->
## 5. Levels of extension

Each costs more to own than the one before.

<!-- F099 -->
## 6. Same UI component in every host

<!-- F109 -->
## 7. Any back end

<!-- F118 -->
## 8. No rule only on a screen

<!-- F125 -->
## 9. Use by agents

Most code that uses the frontend will be written by coding agents.

<!-- F134 -->
## 10. One npm package, in tiers

<!-- F142 -->
## 11. Operation

<!-- F143 -->
- DO prefer the workload with fewer customizations. It is cheaper to run, to support and to upgrade

<!-- F146 -->
- DO NOT generate a project into a customer's repository for what the shell can render from metadata

<!-- F147 -->
- DO NOT let a workload modify the TALXIS runtime: no patched copy of the frontend, no import past the public API, no
  change to the shell. A workload gets a fix or a feature by taking a new npm package version of the frontend
