# npm package

The frontend ships as one
[npm package](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#npm-package), `@talxis/frontend`.
Its [entry points](entry-points.md) decide what a workload loads, and its [tiers](tiers.md) decide what code may know.

## How it works

Beside the code, the npm package carries the guidance for agents, the [lint rules](../extending/lint-rules.md) and the
label resources.

[Releasing](../../../RELEASING.md) gives the scheme of package versions, `MAJOR.YYMM.BUILD`.

## Rules

- <a id="fnp-1"></a>FNP-1 DO ship the frontend as one npm package with one package version
- <a id="fnp-2"></a>FNP-2 DO NOT split off a second npm package to express a boundary. Only a different license, a
  different release cadence or a consumer that must not receive the rest justifies one
- <a id="fnp-5"></a>FNP-5 DO state the license of each entry point and of what it depends on
- <a id="fnp-6"></a>FNP-6 DO take a license or an API key that a dependency needs from the host
- <a id="fnp-11"></a>FNP-11 DO let a workload take any new package version with no change to its metadata. Within its
  major package version, its code needs no change either. A breaking change touches only the public API, which only code
  uses
- <a id="fnp-12"></a>FNP-12 DO ship the change for consumers that
  [COD-2](https://github.com/TALXIS/metadata/blob/master/docs/contributing/code-changes.md#cod-2) requires as a script
  that rewrites their code, where it can be one
- <a id="fnp-14"></a>FNP-14 DO take React and Fluent UI as peer dependencies, covering the package versions that
  manifests declare and that hosts load (FN01)

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FN01 | A React code component (`control-type` `virtual`) declares React and Fluent UI as platform libraries in its manifest, and its bundle leaves them out; a standard code component bundles its own. The manifest allows React 16.14.0; app modules load React 17.0.2, canvas apps 16.14.0. It allows Fluent UI 8.29.0, 8.121.1 or 9.4.0 to 9.46.2, and Fluent UI 9.68.0 is loaded. The host may load a higher compatible package version. A code component names Fluent UI v8 or v9, never both | Documentation: [platform libraries](https://learn.microsoft.com/power-apps/developer/component-framework/react-controls-platform-libraries#supported-platform-libraries-list) |

## Acceptance

- The support desk, made only of declarations, takes the next major package version with no change
- The npm package installs without an override beside the React that Unified Interface loads for code components (FN01)
- The npm package installs without an override beside the latest major release of React, in a Power Apps code app

## Related

- [Releasing](../../../RELEASING.md): package versions, dist-tags and how a release is published
- [Lint rules](../extending/lint-rules.md) and [Guidance for agents](../extending/guidance-for-agents.md): what ships
  beside the code
- [Hosts](../hosts/hosts.md): the hosts whose React and Fluent UI the npm package runs beside
