# Screens for AI agents and tests

A screen of the frontend can be read as data and addressed by names from the metadata, and its declarations can be
rendered in a conversation.

A [channel](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#channel) is a way a workload is
used. A person at a screen is one caller among several, beside
[AI agents](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ai-agent), tests, conversations and
programs that call the API.

Every channel presents the same
[workload contract](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md).

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), an AI agent helps
a support engineer who has a ticket open on the main form of tickets. It reads the page as data:

| Part | What the AI agent reads |
|---|---|
| The field `sd_priority` | Value Normal, editable |
| The field `description` | Empty, required once `sd_priority` is Critical |
| The command "Escalate" | Available |

The AI agent sets `sd_priority` to Critical and runs "Escalate", addressing both by their names in the metadata. A
scenario of TALXIS/testkit finds the same field and command the same way, in every host.

## How it works

| Channel | What the frontend gives it |
|---|---|
| A person at a screen | The rendered page |
| An AI agent beside that person | The structure of the current page as data ([FOC-1](#foc-1)) |
| A test, or an AI agent that drives the page | Automation names taken from the metadata ([FOC-2](#foc-2)) |
| A conversation | Forms as questions, views as results and commands as actions ([FOC-3](#foc-3)) |
| An AI agent without a browser, a program that calls the API | Nothing. It uses the workload contract through the back end, such as the agent server of TALXIS/backend |

## Rules

- <a id="foc-1"></a>FOC-1 DO expose the structure of the current page as data: fields with their state, commands with
  their availability, views with their columns. An AI agent then gets what the person has, from the same description
- <a id="foc-2"></a>FOC-2 DO give every field, command, tab and view a stable, documented automation name taken from the
  metadata, present in the rendered page
- <a id="foc-3"></a>FOC-3 CONSIDER rendering declarations in a conversation: a form as questions, a view as a result, a
  command as an action. Render the conversation from the workload contract, not from the screen

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FO01 | Unified Interface marks the control of a field with a `data-id` that starts with the attribute's logical name, such as `<logical name>.fieldControl-text-box-text` for a text attribute. Microsoft's UI test samples find fields by it, read and set values through the form context by logical name, and click commands by their labels | Documentation: [UI tests through the form context](https://learn.microsoft.com/power-platform/developer/playwright-samples/api-testing) |

## Acceptance

- An AI agent reads what a person sees on the main form of tickets and runs "Escalate", without parsing the page
- A ticket is created and escalated in a conversation, with the rules that the main form of tickets applies

## Related

- [Kernel: workload contract](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md):
  what every channel presents
- [Where logic belongs](../extending/where-logic-belongs.md): which rules a form alone applies
- [Composite definitions](composite-definitions.md): the data that describes a screen
- [Testing](../structure/testing.md): acceptance scenarios that address fields and commands by name
