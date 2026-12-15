# Review

A review of a frontend pull request checks its diff against the rules of these documents. A review agent runs it on
every pull request, and people review the same way.
[Reviewing a pull request](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md) holds the procedure
every TALXIS repository shares, and this page adds what the frontend's documents need.

## Example

A pull request makes the field control of `sd_priority` read `window.Xrm` to find the user's language. The reviewer
writes a finding on that line. It cites [FHS-2](hosting/host-services.md#fhs-2) and suggests the settings host service.
FHS-2 is a DO NOT rule, so the finding fails the check
([RVP-4](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md#rvp-4)).

## Where the rules are

| Document | Holds |
|---|---|
| [Principles](principles.md) | The stances that hold in every part of the frontend |
| The topic of the changed code | Its rules, and the behavior of Dataverse it must match |
| [Guardrails](extending/guardrails.md) | The lint rules that code using the frontend must pass |
| [Glossary](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md) | One term for each concept, and the words never used alone |
| [Contributing](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md) | What holds in every TALXIS repository: terms, checks, diagnostic codes and documents |
| [Gaps](../gaps.md) | What the code still lacks |

## What to check

The reviewer answers each question that applies to the change. The description of a pull request is a short reading
guide and doesn't answer them.

| Subject | Question | Rules |
|---|---|---|
| Purpose | Which milestone of the [roadmap](../roadmap.md) does it serve, or which consumer is blocked without it? | [RVP-10](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md#rvp-10) |
| Declarations | Does it let something be declared that needed code before, or the reverse? Does a UI component take from a callback what a declaration says? | [FRN-1](rendering/renderers.md#frn-1), [FRN-2](rendering/renderers.md#frn-2), [FCD-1](rendering/composite-definitions.md#fcd-1) |
| Dataverse's formats | Does it use Dataverse's declaration as it is? Is each addition one that Unified Interface ignores? Does the frontend's own code parse a declaration? | [FDC-1](rendering/declarations.md#fdc-1), [FDC-2](rendering/declarations.md#fdc-2), [FRN-3](rendering/renderers.md#frn-3) |
| Dataverse's behavior | Does every behavior of Unified Interface, the Client API or the code component context that the code relies on have its row and evidence? | [PR-4](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-4) to [PR-6](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-6) |
| Look | Does every value it draws with come from a token? Can any screen now differ from another? | [FDS-1](look/design-system.md#fds-1), [FDS-3](look/design-system.md#fds-3) |
| Host | Does a UI component gain knowledge of a host, a global variable or an address? Does a composite, a page or the shell gain a TypeScript type of PCF or the Client API? | [FHS-1](hosting/host-services.md#fhs-1), [FHS-2](hosting/host-services.md#fhs-2), [FNP-8](structure/npm-package.md#fnp-8) |
| Every host | Does it hold in each host that renders the declaration: Unified Interface, the TALXIS host, a code app and the test harness? | [FHO-1](hosting/hosts.md#fho-1), [FHO-2](hosting/hosts.md#fho-2), [FUI-3](hosting/unified-interface.md#fui-3) |
| Any back end | Does it hold against Dataverse and the backend? Do the in-memory data and metadata providers stay in stories and tests of single UI components? | [FDP-1](data/data-providers.md#fdp-1), [FDP-6](data/data-providers.md#fdp-6) |
| Rules on data | Does it add a rule that a program calling the API wouldn't see? | [FLS-1](channels/logic-on-a-screen.md#fls-1) |
| Level of extension | Which level of extension does it add to or serve? Does code above level 2 state why a lower level doesn't serve? | [FEL-1](extending/extension-levels.md#fel-1), [FEL-2](extending/extension-levels.md#fel-2) |
| Public API | What does it add to, change in or remove from the public API? Does a breaking change come with the rewrite for consumers? | [FNP-10](structure/npm-package.md#fnp-10), [FNP-11](structure/npm-package.md#fnp-11), [FNP-13](structure/npm-package.md#fnp-13), [CN-16](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-16) |
| Tier | Which tier does it belong to? What does a workload that doesn't use it now load? | [FNP-4](structure/npm-package.md#fnp-4), [FNP-7](structure/npm-package.md#fnp-7) |
| Agents | Do the guidance for agents and the lint rules change with the code they describe? | [FNP-17](structure/npm-package.md#fnp-17), [FGR-1](extending/guardrails.md#fgr-1), [FGR-4](extending/guardrails.md#fgr-4) |
| Tests | Does a change to the look show its difference in the rendered stories? | [FTS-2](structure/testing.md#fts-2) |
| Scope | Does it belong in the kernel or the backend instead? Does it parse solution files, merge solution layers or validate? | [PR-11](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-11), [FDP-3](data/data-providers.md#fdp-3) |
| Workloads | Does it render outside this repository, or let a workload change the runtime? Does it generate a project for what the shell renders? | [FPR-1](principles.md#fpr-1) to [FPR-3](principles.md#fpr-3) |
| Duplicates | Does anything it adds already exist, in this repository or in a library it builds on? | [CN-15](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-15) |
| Confidentiality | Does it add a customer name, a project code, a customer's solution, or text from a source that isn't public? | [CN-33](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-33), [CN-34](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-34) |
| Documents | Does it remove the rows of the gaps it closes? | [CN-25](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-25) |

## Related

- [Reviewing a pull request](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md): the procedure
  every TALXIS repository shares
- [Principles](principles.md): the stances that hold in every part of the frontend
- [Gaps](../gaps.md): what the code still lacks, and the rows a pull request closes
