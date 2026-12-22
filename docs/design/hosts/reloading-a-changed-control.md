# Reloading a changed control

A rebuilt control replaces the old one on a running screen, with no reload of the page. The control loader of the
[host services](host-services.md) does it.

## How it works

A host that follows saved changes gets a rebuilt bundle as a change of the code component's component instance, served
with the metadata version
([kernel: compiled content](https://github.com/TALXIS/metadata/blob/master/docs/design/versions/compiled-content.md#compiled-content)).
The control loader registers the
[update handler](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#update-handler) for
code components, which re-creates each instance of the changed control ([FRL-1](#frl-1)).

The browser's developer tools show a control's sources through the source map kept with its bundle
([kernel: BCP-4](https://github.com/TALXIS/metadata/blob/master/docs/platform/local-development/building-code-projects.md#bcp-4)).

## Rules

- <a id="frl-1"></a>FRL-1 DO re-create each instance of a control whose bundle changed, from the control loader's update
  handler, and keep the route and the open record. A reload of the page would lose them
- <a id="frl-2"></a>FRL-2 DO load a control's bundle from the metadata version the screen renders, keyed by its content
  hash, never by the `version` in its manifest. A local build changes the bundle without raising that `version`
  ([FUI-10](unified-interface.md#fui-10))
- <a id="frl-3"></a>FRL-3 DO load each bundle and script library in the local host so that the browser's developer tools
  can resolve its source map

## Acceptance

- A rebuilt bundle of the dataset control of "Active tickets" reaches the open view in the local host with no page
  reload. The view keeps its route

## Related

- [Following metadata changes](../data/following-metadata-changes.md): how a running screen follows changes of metadata
- [Kernel: changes in a running development environment](https://github.com/TALXIS/metadata/blob/master/docs/platform/local-development/from-edit-to-screen.md#changes-in-a-running-development-environment):
  which changes reload a control
- [Debugging and tracing](https://github.com/TALXIS/cli/blob/master/docs/design/local-stack/debugging-and-tracing.md) in
  TALXIS/cli: where the local process serves a source map
- [Unified Interface](unified-interface.md): the `version` in a manifest, which Unified Interface goes by
