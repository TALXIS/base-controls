# Declarations

A declaration is a screen described as metadata, such as a form in FormXml, a view as a saved query or navigation as a
sitemap. The frontend renders declarations first. Code is for what a declaration can't say.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), the team wants
`sd_priority` at the top of the main form of tickets. In the declaration, the change moves one cell in the form's
FormXml. The [kernel](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#kernel) checks it within
a second. Unified Interface and the TALXIS host both render it, and a test finds the field by its name. As a React
screen, the same change is code that runs only in the host it was written for. The team owns it from then on.

## How it works

### A program and a description

A tree of [UI components](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component) is a
program: what a screen holds is known only when it runs. A declaration is data that the kernel, tools, coding agents and
AI agents read without running it.

| Concern | The screen is a declaration | The screen is code |
|---|---|---|
| An attribute that doesn't exist | The kernel reports it in the build, with file and line | Found when the screen runs |
| Screens that show an attribute | A query over metadata | A search through the source code |
| A customer's change to the vendor's form | A [customer layer](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#customer-layer) over the [vendor layer](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#vendor-layer), merged by Dataverse or the kernel | A fork, merged by hand |
| A new API of the UI component library | The renderer changes | Every call site changes |
| [Hosts](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host) | Unified Interface and the TALXIS host | The host it was written for |
| Tests | Scenarios address fields and commands by name | Selectors for each screen |
| One person's rearrangement | A [user layer](user-layers.md) | A build and a deployment |

### What a declaration costs

A declaration says only what its XML or JSON schema allows. A new idea doesn't fit until the schema is extended, which
takes longer than writing the UI component once. A declaration is also one step away from what is drawn, so a rendering
defect is harder to trace.

That cost is paid once, in this repository. Code costs every workload that contains it, at every upgrade.

### Composition stays

UI components of this repository render every declaration, and the [renderers](renderers.md) are composed in React.
Declarations don't replace composition:

| Use of composition | What it is for |
|---|---|
| Design of a new UI component | Designing, trying and showing it. It gets no declaration before it has worked as a composition ([composite definitions](composite-definitions.md)) |
| The [free mode](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#free-mode) of every composite, and the last level of extension | Saying what a declaration can't, with the same UI components under the same host |
| The renderers | Building them |

### Dataverse's formats

The frontend keeps Dataverse's declarations: FormXml, saved queries, sitemaps. Existing workloads are written in them,
and validation, layering and deployment exist for them. Unified Interface renders them, so a workload adopts the
frontend one control at a time and can leave the same way.

What Dataverse doesn't declare, such as a task plan, gets a [composite definition](composite-definitions.md).

## Rules

- <a id="fdc-1"></a>FDC-1 DO use Dataverse's declarations as they are, extended only by additions that Unified Interface
  ignores, such as a parameter of a control binding
- <a id="fdc-2"></a>FDC-2 DO NOT add a format of our own, in a file or an entity, for what a component instance of
  Dataverse already describes. Two descriptions of one screen drift apart
- <a id="fdc-3"></a>FDC-3 DO make a coding agent change a declaration wherever one can express the change, and write
  code only for the rest

## Acceptance

- A coding agent asked to move `sd_priority` to the top of the main form of tickets changes the form's FormXml and adds
  no TypeScript

## Related

- [Renderers](renderers.md): how a declaration becomes a screen
- [Composite definitions](composite-definitions.md): declarations for what Dataverse doesn't declare
- [User layers](user-layers.md): one person's changes to a declaration
- [Extension levels](../extending/extension-levels.md): what code does where a declaration can't, and the reason each
  level above it needs
- [Where logic belongs](../extending/where-logic-belongs.md): rules on data, which hold for every caller
- [Kernel: workload contract](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/workload-contract.md):
  what a conversation is presented from
