# Where logic belongs

Logic on a screen is what runs while a person edits a form: requirement levels, visibility, default values, command
rules and scripts. The frontend shows rules and may check them early. A rule that must hold for every caller belongs to
the back end, which enforces the
[workload contract](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md) for
every [channel](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#channel).

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a business rule
scoped to the entity `sd_ticket` shows an error when `sd_priority` is Critical and the description is empty. It also
marks the description required. The main form of tickets shows the description as required once `sd_priority` is
Critical. The error is what the server enforces (kernel
[W02](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md#how-dataverse-does-it)).
The backend refuses a ticket without a description, whether it comes from the form, the data API or an AI agent.

A form script that hides the section "SLA" for tickets with priority Low is form logic. Only the form has it, so the
report of [FLS-3](#fls-3) lists it.

## How it works

| Kind | Declared in | Holds for |
|---|---|---|
| Constraint on data: what is valid, allowed and required | Metadata that the back end enforces, such as a business rule scoped to the entity that shows an error (kernel W02) | Every caller |
| Form logic: visible, read-only, default, required on the form | The form, a business rule scoped to forms, a business-required attribute (kernel W03), and what a business rule scoped to the entity locks, hides or requires (kernel W02) | The form only |
| Command rules | The declaration of the command | The command bar, which evaluates them |
| Form scripts and command scripts | The script libraries that a form or a command names | The form or the command. The script loader runs them for compatibility ([host services](../hosts/host-services.md)) |
| Logic inside a control | The code of the control | Its presentation |

On a form, business rules run as FL05 to FL07 describe.

## Rules

- <a id="fls-1"></a>FLS-1 DO NOT put into the frontend a rule that a program calling the API, or an AI agent, must obey
  as well. Declare it in metadata that the back end enforces, and show it on the form
- <a id="fls-2"></a>FLS-2 DO prefer a declared rule to a script. Form scripts and command scripts are the last choice,
  kept for compatibility
- <a id="fls-3"></a>FLS-3 DO report, for a workload, the form scripts, command scripts and controls that hold logic of
  their own. The kernel reports the rules that only forms apply
  ([WC-5](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md#wc-5))

## How Dataverse does it

Where business rules run, and which requirement levels the APIs enforce, are in the kernel's
[workload contract](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md#how-dataverse-does-it),
rows W01 to W04.

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FL01 | A business-required attribute doesn't block a save on a form when it is hidden, sits on a hidden tab or section, or has its requirement level lowered by a script. Nor does it block a save through the API. For data integrity, Learn points to business rules scoped to the entity and to plug-ins | Documentation: [troubleshoot form issues](https://learn.microsoft.com/power-apps/developer/model-driven-apps/troubleshoot-forms) |
| FL02 | `setRequiredLevel` changes the requirement level on the form only. Lowering it for an attribute that the server requires makes the save fail when the value is empty | Documentation: [setRequiredLevel](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/attributes/setrequiredlevel) |
| FL03 | A classic command has enable rules and display rules, which every user's browser downloads and evaluates. A custom rule may return a promise; one that doesn't resolve within 10 seconds counts as false | Documentation: [ribbon commands](https://learn.microsoft.com/power-apps/developer/model-driven-apps/define-ribbon-commands), [enable rules](https://learn.microsoft.com/power-apps/developer/model-driven-apps/define-ribbon-enable-rules) |
| FL04 | A modern command decides its visibility with a Power Fx formula, and may run JavaScript as its action | Documentation: [Power Fx with commands](https://learn.microsoft.com/power-apps/maker/model-driven-apps/commanding-use-powerfx), [command designer](https://learn.microsoft.com/power-apps/maker/model-driven-apps/use-command-designer) |
| FL05 | On a form, a business rule runs as script that the form registers for its `OnLoad`, `OnSave` and `OnChange` events. A rule that names an attribute that isn't on the form doesn't run on that form | Documentation: [disable form handlers](https://learn.microsoft.com/power-apps/developer/model-driven-apps/troubleshoot-forms#use-url-parameters-to-disable-various-form-components), [business rule not firing](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form#is-the-business-rule-not-firing-for-a-form) |
| FL06 | Every action of a business rule targets an attribute: set a value or a default, show an error, lock, hide, require or recommend. No action targets a tab or a section | Documentation: [business rule actions](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-business-rules-recommendations-apply-logic-form) |
| FL07 | A value that a business rule sets on a form raises no `OnChange` event, as a value that `setValue` sets raises none | Observed. For `setValue`: Documentation: [OnChange](https://learn.microsoft.com/power-apps/developer/model-driven-apps/clientapi/reference/events/attribute-onchange) |

## Acceptance

- A Critical ticket without a description shows the message on the form that the data API returns

## Related

- [Kernel: workload contract](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md):
  what every caller may do, business rules included
- [Screens for AI agents and tests](../rendering/screens-for-ai-agents-and-tests.md): the callers that never see a form
- [Host services](../hosts/host-services.md): the script loader
- [Extension levels](extension-levels.md): why a script or a control is the last choice
