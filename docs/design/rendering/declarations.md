# Declarations

A declaration is a screen described as metadata, such as a form in FormXml, a view as a saved query or navigation as a
sitemap. The frontend renders declarations first. Code is for what a declaration can't say.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), the team wants
`sd_priority` at the top of the main form of tickets. In the declaration, the change moves one cell in the form's
FormXml. The [kernel](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#kernel) checks it within
a second, Unified Interface and the TALXIS host both render it, and a test finds the field by the name `sd_priority`. As
a React screen, the same change is code that runs only in the host it was written for, and the team owns it from then
on.

## How it works

### A program and a description

React makes a screen quick to write, and a coding agent makes it quicker. A tree of
[UI components](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#ui-component) is still a
program: what a screen holds is known only when it runs, and only to the browser that ran it. A declaration is data. It
can be read, compared, checked, merged, translated, secured and described without running anything.

| Question | The screen is a declaration | The screen is code |
|---|---|---|
| Does the attribute it shows exist? | The kernel checks it in the build, with file and line | Found when the screen runs |
| Which screens show this attribute? | A query over metadata | A search through the source code, then reading |
| Can a customer change the vendor's form and still take the vendor's next solution version? | A [customer layer](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#customer-layer) over the [vendor layer](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#vendor-layer) of the form, merged by Dataverse or by the kernel | A fork, merged by hand each time |
| What happens when the UI component library changes its API? | Nothing; the renderer changes | Every call site is rewritten |
| Does it run in Unified Interface and in the TALXIS host? | Both render the declaration | Only in the [host](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#host) it was written for |
| Does a rule on it hold for a call to the [data API](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#data-api)? | A constraint declared in the metadata is enforced by the back end. Form logic stays on the form, and is known to be form logic | The rule is in the UI component, and other callers never meet it |
| Can an agent be told what a user can do here? | The declaration is the answer | The agent runs the screen in a browser and interprets what is drawn |
| Can it be used in a conversation? | Through the [workload contract](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#workload-contract), which comes from the same declarations | Written again |
| How is it tested? | Scenarios address fields and commands by their names in the metadata | Selectors written for each screen |
| Does it look like the other screens? | It can't look different | Where its author kept to the conventions |
| Can one person, or an agent on their behalf, rearrange it? | A [user layer](user-layers.md); removing it undoes the change | A build and a deployment |
| Who owns it in three years? | The platform | Whoever generated it |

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

The frontend keeps Dataverse's declarations: FormXml, saved queries, sitemaps. Existing workloads are written in them.
Unified Interface renders them, so a workload adopts the frontend one control at a time and can leave the same way.
Validation, layering, deployment, tools and people for them exist. A second format for a form would mean two forms. None
of these reasons depends on how well the formats are designed.

What Dataverse doesn't declare, such as a task plan, gets a [composite definition](composite-definitions.md).

### Agents change declarations

A coding agent asked to change a screen changes its declaration, where the declaration can express the change. The edit
is small, the kernel checks it within a second, and a reviewer reads it as data. A React screen written instead is code
that somebody owns from then on. The guidance, the tools and the checks of this repository lead an agent to the
declaration. Each level of extension above it needs a reason ([extension levels](../extending/extension-levels.md)).

## Rules

- <a id="fdc-1"></a>FDC-1 DO use Dataverse's declarations as they are, and extend one only by an addition that Unified
  Interface ignores, such as a parameter of a control binding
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
- [Extension levels](../extending/extension-levels.md): what code does where a declaration can't
- [Kernel: workload contract](https://github.com/TALXIS/metadata/blob/master/docs/design/serving/workload-contract.md):
  what a conversation is presented from
