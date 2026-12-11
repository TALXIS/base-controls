# Declarations

What a declaration is, such as a form or a view described as metadata, and why the frontend renders declarations before
anyone writes code.

<!-- F024 -->
React makes a screen quick to write, and a coding agent makes it quicker.

<!-- F025 -->
A tree of UI components is a program. What a screen contains is known when the program runs, and only to the
browser that ran it. A declaration is data. It can be read, compared, checked, merged, translated, secured and
described without running anything. The table lists what follows from that difference.

## Example

## How it works

<!-- F026 F027 F028 F029 F030 F031 F032 F033 F034 F035 F036 F037 -->
| Question | The screen is a declaration | The screen is code |
|---|---|---|
| Does the attribute it shows exist? | Checked by the kernel when the solution is built, with file and line | Found when the screen runs |
| Which screens show this attribute? | A query over metadata | A search through the source code, then reading |
| Can a customer change the vendor's form and still take the vendor's next solution version? | A customer layer over the vendor layer of the form, merged by Dataverse or by the kernel | A fork, merged by hand each time |
| What happens to it when the UI component library changes its API? | Nothing. The renderer changes | Every call site is rewritten |
| Does it run in the first-party host and in the TALXIS host? | Both render the declaration | In the host the code was built for |
| Is a rule on it enforced for a call to the data API? | A constraint declared in the metadata is enforced by the back end. Behavior of a form stays on the form and is known as such | The rule is in the UI component and does not hold for other callers |
| Can an agent be told what a user can do here? | The declaration is the answer | The agent runs the screen in a browser and interprets what is drawn |
| Can it be used in a conversation? | Rendered as questions and results from the same declaration | Written again |
| How is it tested? | Acceptance scenarios address fields and commands by their names in the metadata | Selectors written for each screen |
| Does it look like the other screens? | It cannot look different | Where its author kept to the conventions |
| Can one person, or an agent on their behalf, rearrange it? | A user layer; deleting the user layer undoes the change | A build and a deployment |
| Who owns it in three years? | The platform | Whoever generated it |

<!-- F038 -->
A declaration says only what its XML or JSON schema allows. A new idea does not fit until that schema is extended, and
extending the schema takes longer than writing the UI component once. A declaration is also one step away from what is
drawn, which makes a rendering defect harder to trace.

<!-- F039 -->
That cost is paid once, in this repository. Code costs every workload that contains it, at every upgrade.

<!-- F040 -->
Every declaration is rendered by UI components from this repository. The renderers of declarations are built on
composition in React, and declarations do not replace composition.

<!-- F041 -->
| Use of composition | Detail |
|---|---|
| Design of a new UI component | It is designed, tried and shown as a composition. It gets no declaration before it has worked as a composition |
| The free mode of every composite and the last level of extension | What a declaration cannot say is written with the same UI components, under the same host |
| The renderers | They are built by composition |

<!-- F043 -->
The reasons for keeping FormXml, saved queries and sitemaps do not depend on how the formats are designed:

- the workloads that exist are written in them and run today
- the first-party host renders them, so a workload adopts the frontend one control at a time and can leave the same
  way
- validation, layering, deployment, tools and people for them exist
- a second format for a form means two forms

<!-- F047 -->
An agent asked to change a screen changes its declaration, where the declaration can express the change. The edit is
small, checked by the kernel within a second and reviewed as data. An agent that writes a React screen instead produces
code that somebody owns from then on. The guidance, the tools and the checks of this repository lead an agent to change
the declaration, and require a decision before it writes a React screen.

## Rules

<!-- F062 -->
- DO use the declarations of the reference platform as they are. An extension of a declaration is an addition that the
  first-party host ignores, such as a parameter of a control binding, never a second format for something the reference
  platform already describes

<!-- F063 -->
- DO NOT introduce a file or an entity that describes a workload beside its component instances

<!-- F131 -->
- DO have an agent that changes a workload produce a declaration where one can express the change, and code only
  for the rest

## How Dataverse does it

## Acceptance

<!-- F133 -->
Asked to rearrange a screen, it produces a change to a declaration.

## Related
