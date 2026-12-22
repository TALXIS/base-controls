# Guidance for agents

The [guidance for agents](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#guidance-for-agents)
is the instructions for
[coding agents](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#coding-agent) that build with
the frontend. It ships in the npm package beside the lint rules ([FGA-2](#fga-2)).

## How it works

The strict mode of a composite yields a composite definition that the kernel checks; the free mode yields code that the
workload owns.

## Rules

- <a id="fga-1"></a>FGA-1 DO point the guidance for agents, its examples and the tools for agents at the strict mode of
  each composite
- <a id="fga-2"></a>FGA-2 DO ship the guidance for agents in the package version whose code it describes, checked
  against that code

## Acceptance

- A coding agent that follows the shipped guidance writes code that passes the shipped lint rules

## Related

- [Lint rules](lint-rules.md): what checks the code that a coding agent writes
- [Extension levels](extension-levels.md): the strict mode and the free mode of a composite
- [Declarations](../rendering/declarations.md): why a declaration comes before code
