# Logic on a screen

Form logic that runs while a person edits, and why rules for every caller belong to the back end.

## Example

## How it works

<!-- F274 -->
| Kind | Standing |
|---|---|
| Constraints on data: what is valid, allowed and required of every caller | Declared in metadata and enforced by the back end. The frontend shows them and may check early |
| Behavior of a form: visible, read-only, default, required on the form | Rendered from metadata. The reference platform applies these on a form only; one that must hold for every caller is declared as a constraint |
| Command rules | Evaluated by the command bar from their declarations |
| Form scripts and command scripts | Loaded and run for compatibility, with the form context. The last choice for new work |
| Logic inside a custom control | Allowed for presentation. A rule about data belongs in the metadata |

## Rules

<!-- F059 -->
- DO NOT put into the frontend a rule that a program calling the API, or an agent, would have to obey as well. Such a
  rule is declared in the metadata and enforced by the back end; the frontend shows it

<!-- F119 -->
- DO show rules without owning them. Whether something is required, read-only, visible, valid or allowed comes from the
  metadata and the back end

<!-- F120 -->
- DO tell a constraint on data apart from behavior of a form. A constraint holds for every caller and the back end
  enforces it.

<!-- F121 -->
- DO prefer a declared rule to a script. Form scripts and command scripts are supported for compatibility and are the
  last choice

<!-- F276 -->
- DO report, for a workload, the logic that exists only in scripts and controls. Other callers will not have it

## How Dataverse does it

<!-- F120 -->
What the reference platform applies on a form only, such as a business-required attribute, is presentation until it is
declared as a constraint

## Acceptance

## Related
