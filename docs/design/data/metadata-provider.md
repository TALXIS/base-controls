# Metadata provider

The [metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider)
reads metadata for the frontend. It sits beneath the [host services](../hosts/host-services.md), so nothing above it
knows which back end answers.

## How it works

### Kinds of metadata provider

| Kind | Answers from | Used by |
|---|---|---|
| Metadata provider over the metadata API | The metadata API, and the records of forms, views and other component instances in the data API, of Dataverse or the backend | Every host |
| Metadata provider over a metadata snapshot | Files in static storage ([kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/formats/metadata-snapshots.md)) | A host whose deployment publishes a metadata snapshot |
| In-memory metadata provider | Sample metadata | Stories and tests of single UI components |

### The kernel in the browser

The [kernel](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#kernel) runs in the browser behind
the metadata provider ([FMP-2](#fmp-2)). It reads a metadata snapshot with its query library
([MS-3](https://github.com/TALXIS/metadata/blob/master/docs/design/formats/metadata-snapshots.md#ms-3)), applies
user layers on Dataverse
([UL-8](https://github.com/TALXIS/metadata/blob/master/docs/design/layering/user-layers.md#ul-8)) and answers the
[metadata API](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/metadata-api.md) in a web
worker. Against Dataverse, it reads what the metadata provider fetched as a
[capture](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#capture) of effective metadata
([SRC-4](https://github.com/TALXIS/metadata/blob/master/docs/design/workspace/metadata-sources.md#src-4)):

| Input | The metadata provider reads it with |
|---|---|
| Entities, with their attributes, relationships and option sets | `RetrieveMetadataChanges`, from the stamp of its last read (kernel [V01](https://github.com/TALXIS/metadata/blob/master/docs/design/versions/change-feed.md#how-dataverse-does-it)) |
| Forms, views, sitemaps, app modules and web resources | The data API, as records (kernel [A05](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/metadata-api.md#how-dataverse-does-it)) |
| User layers | The data API, from where [user layers](../rendering/user-layers.md) are stored. A metadata snapshot never holds them ([MS-7](https://github.com/TALXIS/metadata/blob/master/docs/design/formats/metadata-snapshots.md#ms-7)) |

It loads progressively, as from a metadata snapshot: the app module and its sitemap first, then what the open page
names.

## Rules

- <a id="fmp-1"></a>FMP-1 DO read metadata through one metadata provider interface. A service that composes metadata for
  one host is an optimization behind it, with the same results
- <a id="fmp-2"></a>FMP-2 DO NOT parse solution files, merge solution layers, validate or describe entities, forms and
  views in the frontend's own code. The kernel does it behind the metadata provider
  ([PR-11](https://github.com/TALXIS/metadata/blob/master/docs/design/principles.md#pr-11))
- <a id="fmp-3"></a>FMP-3 DO fetch every input of the kernel in the browser in the metadata provider, and hand over the
  answers as Dataverse sent them. The kernel parses them as on a server

## Acceptance

- In a browser with no backend, the metadata provider gets the answer to the query of the
  [kernel's example](https://github.com/TALXIS/metadata/blob/master/docs/design/apis-and-tools/metadata-api.md#example)
- The frontend opens the app module "Support desk" from a metadata snapshot in static storage, with no server code

## Related

- [Resolution context](resolution-context.md): whose effective metadata the metadata provider asks for
- [Following metadata changes](following-metadata-changes.md): how cached metadata follows a change
- [Data providers](data-providers.md): how records are read, why both interfaces stay free of any one protocol
  ([FDP-1](data-providers.md#fdp-1)), and the rules of the in-memory data provider and metadata provider
- [Kernel: captures of environments](https://github.com/TALXIS/metadata/blob/master/docs/design/workspace/captures-of-environments.md):
  how a live environment is read
- [Kernel: metadata snapshots](https://github.com/TALXIS/metadata/blob/master/docs/design/formats/metadata-snapshots.md):
  how the kernel reads metadata in the browser
