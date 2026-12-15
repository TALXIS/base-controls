# Review

A review of a frontend pull request checks its diff against the rules of these documents. A review agent runs it on
every pull request, and people review the same way.
[Reviewing a pull request](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md) holds the procedure
every TALXIS repository shares, and this page adds what the frontend's documents need.

## Example

A pull request makes the field control of `sd_priority` read `window.Xrm` to find the user's language. The reviewer
writes a finding on that line. It cites the rule of [Host services](hosting/host-services.md#rules) that forbids a
UI component to read a global variable, and suggests the settings service. The rule is a DO NOT rule, so the finding
fails the check ([RVP-4](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md#rvp-4)).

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
| Declarations | Does it let something be declared that needed code before, or the reverse? Does a UI component take from a callback what a declaration says? | [Declarations](rendering/declarations.md#rules), [Renderers](rendering/renderers.md#rules) |
| Dataverse's formats | Does it read Dataverse's declaration as it is? Is each addition one that Unified Interface ignores? | [Declarations](rendering/declarations.md#rules) |
| Dataverse's behavior | Does every behavior of Unified Interface, the Client API or the code component contract that the code relies on have its row and evidence? | [PR-4](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-4) to [PR-6](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-6) |
| Look | Does every value it draws with come from a token? Can any screen now differ from another? | [Design system](look/design-system.md#rules) |
| Host | Does a UI component gain knowledge of a host, a global variable or an address? Does a composite, a page or the shell gain a TypeScript type of the code component contract or the Client API? | [Host services](hosting/host-services.md#rules), [npm package](structure/npm-package.md#rules) |
| Every host | Does it hold in each host that renders the declaration: Unified Interface, the TALXIS host, a code app and the test harness? | [Hosts](hosting/hosts.md#rules), [Unified Interface](hosting/unified-interface.md#rules) |
| Any back end | Does it hold against Dataverse, the backend and the in-memory data and metadata providers of its tests? | [Data providers](data/data-providers.md#rules) |
| Rules on data | Does it add a rule that a program calling the API wouldn't see? | [Logic on a screen](channels/logic-on-a-screen.md#rules) |
| Level of extension | Which level of extension does it add to or serve? Does the pull request give the reason for a level above the second? | [Extension levels](extending/extension-levels.md#rules) |
| Public API | What does it add to, change in or remove from the public API? Does a breaking change come with the rewrite for consumers? | [npm package](structure/npm-package.md#rules), [CN-16](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-16) |
| Tier | Which tier does it belong to? What does a workload that doesn't use it now load? | [npm package](structure/npm-package.md#rules) |
| Agents | Do the guidance for agents and the lint rules change with the code they describe? | [npm package](structure/npm-package.md#rules), [Guardrails](extending/guardrails.md#rules) |
| Scope | Does it belong in the kernel or the backend instead? Does it parse solution files, merge solution layers or validate? | [PR-11](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-11), [Platform overview](https://github.com/TALXIS/metadata/blob/master/docs/platform/overview.md) |
| Workloads | Does it render outside this repository, or let a workload change the runtime? Does it generate a project for what the shell renders? | [FPR-1](principles.md#fpr-1) to [FPR-3](principles.md#fpr-3) |
| Duplicates | Does anything it adds already exist, in this repository or in a library it builds on? | [CN-15](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-15) |
| Confidentiality | Does it add a customer name, a project code, a customer's solution, or text from a source that isn't public? | [CN-33](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-33), [CN-34](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-34) |
| Documents | Does it remove the rows of the gaps it closes? | [CN-25](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-25) |

## Related

- [Reviewing a pull request](https://github.com/TALXIS/metadata/blob/master/docs/platform/review.md): the procedure
  every TALXIS repository shares
- [Principles](principles.md): the stances that hold in every part of the frontend
- [Gaps](../gaps.md): what the code still lacks, and the rows a pull request closes
