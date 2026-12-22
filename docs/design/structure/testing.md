# Testing

Testing proves the frontend's behavior without a browser where it can, and its look by comparing images. Scenarios
written once prove the same behavior in every host.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a change to the
field control for option set attributes, which shows `sd_priority`, meets each kind of test:

| Test | What it does |
|---|---|
| Unit test | Maps the value of the option "High" to its label in each language, without a browser |
| UI component test | Renders the main form of tickets on the in-memory data and metadata providers, and picks "High" |
| Story comparison | Compares the story of the field control by image, in light and dark themes and each density |
| Scenario | "A new ticket gets a priority" passes in Unified Interface and in the TALXIS host |
| Consumer build | A new project installs the packed npm package and imports `@talxis/frontend/fields` |

## How it works

### Kinds of test

| Kind | Runs on | Proves |
|---|---|---|
| Unit test | The data, core and host services tiers | Behavior, without a browser |
| UI component test | A composite on the in-memory data and metadata providers | It renders a declaration and reacts to input |
| Story comparison | Storybook stories, rendered as images in each theme and density | The look |
| Scenario | The step bindings of [TALXIS/testkit](https://github.com/TALXIS/testkit), in every host | The same behavior in every host |
| Consumer build | The packed npm package, in a new project | It installs, and its documented entry points resolve |

The in-memory data provider and metadata provider serve UI component tests and stories only
([FDP-6](../data/data-providers.md#fdp-6)). A scenario in a host of this repository runs on a local environment with
sample data, as a prototype does. The test harness that runs UI component tests is described in
[hosts](../hosts/hosts.md#the-test-harness).

Open: how a control written for the Client API gets its data in a UI component test. Its calls to `Xrm.WebApi` and
`context.webAPI` carry OData or FetchXML, which the in-memory data provider doesn't answer. Either the transport replays
[recordings](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#recording) from Dataverse, or each
such call fails with an error that names it ([FCX-4](../hosts/code-component-context-and-client-api.md#fcx-4)).

## Rules

- <a id="fts-1"></a>FTS-1 DO run the unit tests, the UI component tests, the story comparison and the consumer build on
  every pull request
- <a id="fts-2"></a>FTS-2 DO compare the rendered Storybook stories by image in each theme and density, and show each
  difference in its pull request
- <a id="fts-3"></a>FTS-3 DO keep the step bindings of TALXIS/testkit passing in every host

## Related

- [Hosts](../hosts/hosts.md): the hosts a scenario runs in, and the test harness
- [Data providers](../data/data-providers.md): the in-memory data provider and metadata provider
- [Tokens and themes](../design-system/tokens-and-themes.md): the themes and densities that stories cover
- [npm package](npm-package.md): what the consumer build installs
