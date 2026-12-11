# Hosts

Where a UI control runs: the Unified Interface, a code app, the TALXIS host and a test harness, and what stays the same
in all of them.

<!-- F207 -->
A host is the page a UI component runs in. It provides the context of the code component contract and the client
API. A test harness is not a host: it runs UI components in tests over the host services of this repository and
in-memory data and metadata providers, with no shell, no pages and no back end.

## Example

## How it works

<!-- F208 -->
| Host | Shell and pages | Host services | Back end |
|---|---|---|---|
| First-party host | Its own | Its own | The reference platform |
| TALXIS host | From this repository | From this repository | The reference platform or the backend, behind the deployment's own gateway |
| Code app | Its own layout, pages from this repository where wanted | From this repository | The same as the TALXIS host |
| Hosted code app | Its own layout, as a code app | From this repository, mounted by the code app | The reference platform, through the Power Apps client library for code apps |
| Local host | From this repository | From this repository | The backend on the same machine, or in-memory data and metadata providers |

## Rules

<!-- F100 -->
- DO ship a UI component so that it runs as a control in the first-party host, in the TALXIS host, in a
  code app and in a test harness, from one code base

<!-- F101 -->
- DO keep any two hosts identical in look and behavior where both render the same declaration. A difference is a defect
  or a documented limit of one host

<!-- F102 -->
- DO build prototypes from the real UI components on sample data. A prototype that looks different from the product
  misleads

<!-- F107 -->
- DO keep a hosted code app among the hosts the frontend supports. A code app is the last level of extension, and it is
  also the first thing many people coming from the reference platform will build; it uses the same UI components and
  host services

<!-- F205 -->
- DO keep knowledge of a particular host out of every tier beneath host services. The first-party host supplies its own
  shell, pages and host services; the tiers from composites down run inside it as controls

<!-- F209 -->
- DO build the TALXIS host and the local host from the same shell, pages and host services. Each of the two adds its
  addresses, its sign-in and its deployment, and nothing a user sees

<!-- F210 -->
- DO give a code app and the test harness the same host services, those of this repository. The shell is not required of
  them: a code app has its own layout, and the test harness has none

<!-- F211 -->
- DO NOT write a second shell for prototypes, demos or tests. The local host is the same product as the TALXIS host, on
  another back end

<!-- F212 -->
- DO keep a hosted code app working as a host. It is not the first choice for building a workload, and it is where
  someone who comes from the reference platform starts: the same UI components, the same host services with a transport
  over the Power Apps client library for code apps, TypeScript types generated from the same metadata

<!-- F213 -->
- DO NOT make a hosted code app write its own context of the code component contract, or its own stand-in for the client
  API. It mounts the host services of this repository

## How Dataverse does it

## Acceptance

<!-- F082 -->
Test: a control moved between the first-party host, the TALXIS host and a test harness needs no change.

<!-- F108 -->
Test: one acceptance test passes against every host that renders the declaration.

<!-- F413 -->
- one acceptance scenario passes in the first-party host and in a host of this repository, for every declaration both
  render

<!-- F416 -->
- the TALXIS host is built from the shell, the pages and the host services of this repository and has no renderer of
  its own

<!-- F417 -->
- a local host is the same code as the TALXIS host, with other addresses

<!-- F418 -->
- a prototype tool contains no shell, no page, no Xrm implementation and no query evaluator

<!-- F419 -->
- a control runs unchanged in the first-party host, in the TALXIS host and in the test harness

<!-- F420 -->
- a hosted code app mounts the host services of this repository and writes no context of its own for the code component
  contract

<!-- F438 -->
- a control built today loads in every host

## Related
