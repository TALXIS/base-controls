# Performance

Performance budgets are the numbers that a screen of the frontend meets. They limit the frontend's share of following a
change of metadata, the first render of a page and the code a workload loads. A test checks each budget.

## Example

In a local environment that follows the workspace of the
[support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a developer adds the
column `sd_priority` to the view "Active tickets". The open view shows the new column with no reload, within the budget
for the
[whole path](https://github.com/TALXIS/metadata/blob/master/docs/platform/local-development/from-edit-to-screen.md#budget-of-the-whole-path).

## How it works

### Budgets

| What | Budget |
|---|---|
| A change of metadata, from the metadata provider learning of it to the redrawn screen | A checked-in baseline |
| First render of a page | A checked-in baseline |
| Size of the root entry point | A checked-in baseline |

A baseline is the number of the first measurement. A change may lower it.

The budget for the whole path of a change, from a saved source file to the running screen, is in
[kernel: from an edit to the screen](https://github.com/TALXIS/metadata/blob/master/docs/platform/local-development/from-edit-to-screen.md#budget-of-the-whole-path).
It covers a local environment that follows a workspace. The frontend's share is the first row: the
[metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider)
refetches only what changed ([FFM-1](../data/following-metadata-changes.md#ffm-1)), and the screen redraws. On Dataverse
the row doesn't apply. Dataverse sends no event when metadata changes
([FA03](../data/following-metadata-changes.md#how-dataverse-does-it)), and a change arrives by import and publish.

What a workload loads also depends on its [entry points](entry-points.md). The kernel runs in the browser behind the
metadata provider, within its own
[budgets](https://github.com/TALXIS/metadata/blob/master/docs/design/structure/performance.md#budgets).

## Rules

- <a id="fpf-1"></a>FPF-1 DO check every row of [Budgets](#budgets) by a test in continuous integration. The test fails
  when a change makes the row worse than its baseline

## Related

- [Entry points](entry-points.md): what a workload loads
- [Following metadata changes](../data/following-metadata-changes.md): how cached metadata follows a change
- [Kernel performance](https://github.com/TALXIS/metadata/blob/master/docs/design/structure/performance.md): the budgets
  of the kernel in the browser
- [CHK-3](https://github.com/TALXIS/metadata/blob/master/docs/contributing/checks-in-the-build.md#chk-3): who may change
  a baseline
