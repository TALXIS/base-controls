# Guardrails

The lint rules that keep extension code within what the platform supports.

<!-- F255 -->
Lint rules that ship with the npm package and run in the consumer's build and in pull request checks.

## Example

## How it works

## Rules

<!-- F128 -->
- DO check code that extends the frontend with lint rules that ship with the frontend: public entry points only, no
  styling past the tokens, no access to global variables, no data access past the host

<!-- F129 -->
- DO make a bypass of a lint rule explicit and visible in review. Code that bypasses a lint rule is outside what the
  frontend supports on upgrade

<!-- F253 -->
- DO point guidance, examples and tooling for agents at the strict mode

<!-- F256 -->
| Rule | Purpose |
|---|---|
| Imports only from documented entry points | The public API stays the public API |
| No color, size, space or font outside the tokens; no style sheet | One look |
| No `window`, no global `Xrm`, no request outside the host services | A UI component runs in every host |
| No test for a particular host | The same |
| No rule on data that the metadata could declare | Every caller sees one behavior |
| A level of extension above the second carries a stated reason | Code is the exception |

<!-- F257 -->
- DO give every lint rule a code with the prefix `TXF`, so that a finding is matched by its code and never by its text

<!-- F258 -->
- DO make a suppression of a lint rule carry a reason and show in review

<!-- F259 -->
- DO report, for a workload, the level of every screen and every suppression. An upgrade of the frontend is supported
  for what passes the lint rules

## How Dataverse does it

## Acceptance

<!-- F133 -->
Test: an agent that follows the shipped guidance produces code that passes the shipped rules.

<!-- F433 -->
- an agent that follows the shipped guidance produces code that passes the shipped lint rules

## Related
