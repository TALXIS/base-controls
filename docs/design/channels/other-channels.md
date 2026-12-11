# Other channels

How the same workload is presented in a conversation, to an agent and through an API.

<!-- F277 -->
A person at a screen is one caller among several.

## Example

## How it works

## Rules

<!-- F122 -->
- DO keep the structure of a screen available as data: which fields, commands and views a user has in front of them.
  An agent or a conversation is given the same workload from the same description

<!-- F123 -->
- DO keep stable, documented automation names on every UI component, so that a test or an agent addresses a field or
  a command by its name in the metadata

<!-- F278 -->
- DO expose, for the page a user is on, its structure as data: fields with their state, commands with their
  availability, views with their dataset columns

<!-- F279 -->
- DO give every field, command, tab and view a stable automation name taken from the metadata, present in the
  rendered page, for tests and for agents

<!-- F281 -->
- CONSIDER rendering the same declarations in a conversation: a form as questions, a view as a result, a command as an
  action. Such a conversation is rendered from the workload contract of the kernel, not from the screen

## How Dataverse does it

## Acceptance

<!-- F124 -->
Test: what a user can do on a screen can be listed and done without the screen.

<!-- F440 -->
- an agent reads what a user sees on a page and acts on it without parsing the page

<!-- F441 -->
- an acceptance scenario addresses fields and commands by their names in the metadata

<!-- F442 -->
- a form is filled and a command run in a conversation, with the rules the screen would apply

<!-- F449 -->
- an agent is told what a screen holds and allows from its composite definition, without a browser

## Related
