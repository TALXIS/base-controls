# Review questions

A review of a frontend pull request checks its diff against the rules of these documents. A review agent runs it on
every pull request, and people review the same way.
[Reviewing pull requests](https://github.com/TALXIS/metadata/blob/master/docs/contributing/reviewing-pull-requests.md)
holds the procedure and the questions every TALXIS repository shares. This page adds what the frontend's documents need.

## Example

A pull request makes the field control of `sd_priority` read `window.Xrm` to find the user's language. The reviewer
writes a finding on that line. It cites [FHS-2](hosts/host-services.md#fhs-2) and suggests the settings host service.
FHS-2 is a DO NOT rule, so the finding fails the check
([PRC-1](https://github.com/TALXIS/metadata/blob/master/docs/contributing/automated-pull-request-review.md#prc-1)).

## Where the rules are

| Document | Holds |
|---|---|
| [Principles](principles.md) | The stances that hold in every part of the frontend |
| The topic of the changed code | Its rules, and the behavior of Dataverse it must match |
| [Lint rules](extending/lint-rules.md) | The lint rules that code using the frontend must pass |
| [Glossary](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md) | One term for each concept, and the words never used alone |
| [Contributing](https://github.com/TALXIS/metadata/blob/master/docs/contributing/README.md) | What holds in every TALXIS repository: terms, checks, diagnostic codes and documents |
| [Gaps](../gaps.md) | What the code still lacks |

## What to check

The reviewer asks the questions every TALXIS repository shares
([What to check](https://github.com/TALXIS/metadata/blob/master/docs/contributing/reviewing-pull-requests.md#what-to-check)),
then each question of this table that applies to the change.

| Subject | Question | Rules |
|---|---|---|
| Declarations | Does it let something be declared that needed code before, or the reverse? Does a UI component take from a callback what a declaration says? | [FRN-1](rendering/renderers.md#frn-1), [FRN-2](rendering/renderers.md#frn-2), [FCD-1](rendering/composite-definitions.md#fcd-1) |
| Dataverse's formats | Does it use Dataverse's declaration as it is? Is each addition one that Unified Interface ignores? Does the frontend's own code parse a declaration? | [FDC-1](rendering/declarations.md#fdc-1), [FDC-2](rendering/declarations.md#fdc-2), [FRN-3](rendering/renderers.md#frn-3) |
| Look | Does every value it draws with come from a token? Can any screen now differ from another? | [FDS-1](design-system/tokens-and-themes.md#fds-1), [FDS-3](design-system/tokens-and-themes.md#fds-3) |
| Host | Does a UI component gain knowledge of a host, a global variable or an address? Does a composite, a page or the shell gain a TypeScript type of PCF or the Client API? | [FHS-1](hosts/host-services.md#fhs-1), [FHS-2](hosts/host-services.md#fhs-2), [FCX-1](hosts/code-component-context-and-client-api.md#fcx-1) |
| Every host | Does it hold in each host that renders the declaration: Unified Interface, the TALXIS host, a code app and the test harness? | [FHO-1](hosts/hosts.md#fho-1), [FHO-2](hosts/hosts.md#fho-2), [FUI-3](hosts/unified-interface.md#fui-3) |
| Any back end | Does it hold against Dataverse and the backend? Do the in-memory data and metadata providers stay in stories and tests of single UI components? Does cached metadata hold for one resolution context only? | [FDP-1](data/data-providers.md#fdp-1), [FFM-1](data/following-metadata-changes.md#ffm-1), [FDP-6](data/data-providers.md#fdp-6) |
| Rules on data | Does it add a rule that a program calling the API wouldn't see? | [FLS-1](extending/where-logic-belongs.md#fls-1) |
| Level of extension | Which level of extension does it add to or serve? Does code above level 2 state why a lower level doesn't serve? | [FEL-1](extending/extension-levels.md#fel-1), [FEL-2](extending/extension-levels.md#fel-2) |
| Public API | What does it add to, change in or remove from the public API? Does a breaking change ship its rewrite for consumers as a script where it can be one? | [FEP-3](structure/entry-points.md#fep-3), [FEP-4](structure/entry-points.md#fep-4), [FNP-12](structure/npm-package.md#fnp-12) |
| Tier | Which tier does it belong to? What does a workload that doesn't use it now load? | [FEP-2](structure/entry-points.md#fep-2), [FTR-1](structure/tiers.md#ftr-1) |
| Agents | Do the guidance for agents and the lint rules change with the code they describe? | [FGA-2](extending/guidance-for-agents.md#fga-2), [FGR-1](extending/lint-rules.md#fgr-1), [FGA-1](extending/guidance-for-agents.md#fga-1) |
| Tests | Does a change to the look show its difference in the rendered stories? | [FTS-2](structure/testing.md#fts-2) |
| Scope | Does it belong in the kernel or the backend instead? Does it parse solution files, merge solution layers, validate, or keep a description of entities, forms or views of its own? | [PR-11](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-11), [FMP-2](data/metadata-provider.md#fmp-2) |
| Workloads | Does it render outside this repository, or let a workload change the runtime? Does it generate a project for what the shell renders? | [FPR-1](principles.md#fpr-1) to [FPR-3](principles.md#fpr-3) |

## Related

- [Reviewing pull requests](https://github.com/TALXIS/metadata/blob/master/docs/contributing/reviewing-pull-requests.md):
  the procedure and the questions every TALXIS repository shares
- [Principles](principles.md): the stances that hold in every part of the frontend
- [Gaps](../gaps.md): what the code still lacks, and the rows a pull request closes
