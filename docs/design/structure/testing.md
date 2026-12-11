# Testing

How UI controls are tested: stories, tests of single UI components, and comparisons with the Unified Interface.

## Example

## How it works

<!-- F288 -->
| Kind | Proves |
|---|---|
| Unit tests of the data, core and host services tiers | Behavior without a browser |
| UI component tests on in-memory data and metadata providers | A composite renders a declaration and reacts to input |
| Rendered Storybook stories compared by image | The look, in each theme and density |
| Acceptance scenarios | The same behavior in every host |
| A consumer build of the packed npm package | It installs and its documented entry points resolve |

## Rules

<!-- F264 -->
- DO verify the look by comparing rendered Storybook stories, in each theme and density, on every change

<!-- F280 -->
- DO keep the step bindings of [TALXIS/testkit](https://github.com/TALXIS/testkit) passing against
  every host. A scenario written once runs on all of them

## How Dataverse does it

## Acceptance

<!-- F408 -->
- tests run on every pull request

<!-- F431 -->
- a visual difference from a change shows in its pull request

## Related
