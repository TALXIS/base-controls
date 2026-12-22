# Following metadata changes

A running screen follows a change of metadata, such as a new label or a moved field, without a reload. The
[metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider) learns
of the change and refetches what changed.

## Example

In the [support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a support engineer
has the view "Active tickets" open in the local host. A developer changes the label of `sd_priority` in a source file.
The metadata provider refetches the attribute, and the column header shows the new label. The open record and the
unsaved input stay.

## How it works

The backend reports what changed in its
[change feed](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#change-feed). Dataverse sends no
such event (FA03). The metadata provider asks `RetrieveMetadataChanges` again and reads again the forms, views and
sitemaps the screen uses, which no stamp covers (FA06). Against a metadata snapshot, it reads the file that names the
[metadata version](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-version) the
environment runs
([MS-8](https://github.com/TALXIS/metadata/blob/master/docs/design/formats/metadata-snapshots.md#ms-8)).

## Rules

- <a id="ffm-1"></a>FFM-1 DO cache metadata by metadata version and resolution context, and refetch the changed
  component instances when the metadata version changes. A running screen keeps its route, its open record and the
  unsaved input

## How Dataverse does it

| Id | Behavior | [Evidence](https://github.com/TALXIS/metadata/blob/master/docs/contributing/recording-dataverse-behavior.md#evidence) |
|---|---|---|
| FA03 | Dataverse sends no event when metadata changes. A client that caches metadata asks `RetrieveMetadataChanges` for the changes when it starts, or polls (kernel [V01 and V02](https://github.com/TALXIS/metadata/blob/master/docs/design/versions/change-feed.md#how-dataverse-does-it)) | Documentation: [cache schema data](https://learn.microsoft.com/power-apps/developer/data-platform/cache-schema-data#detect-changes) |
| FA06 | `RetrieveMetadataChanges` and its `ServerVersionStamp` cover entity definitions with their attributes, relationships, alternate keys and option sets. Forms, views, sitemaps and app modules are records of the data API, and Learn documents no stamp for their changes | Documentation: [query the schema](https://learn.microsoft.com/power-apps/developer/data-platform/query-schema-definitions#process-data-returned), [cache schema data](https://learn.microsoft.com/power-apps/developer/data-platform/cache-schema-data). Assumed: publishing a form doesn't change the stamp |

## Acceptance

- A changed label of `sd_priority`, a moved field and an added view reach the running screen within the budget in
  [performance](../structure/performance.md)

## Related

- [Metadata provider](metadata-provider.md): what the metadata provider reads, and from where
- [Resolution context](resolution-context.md): for whom the cached metadata was resolved
- [Reloading a changed control](../hosts/reloading-a-changed-control.md): what happens when the code of a
  control changes
- [Performance](../structure/performance.md): the budgets of a first render and of a change of metadata
