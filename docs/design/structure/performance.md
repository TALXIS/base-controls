# Performance

Performance budgets are the numbers that a screen of the frontend meets. They limit the time to show a change of
metadata, the first render of a page and the code a workload loads. A test checks each budget, so speed and size don't
erode one change at a time.

## Example

In a development environment of the
[support desk](https://github.com/TALXIS/metadata/blob/master/docs/design/purpose.md#example), a developer adds the
column `sd_priority` to the view "Active tickets". The open view shows the new column within 1 s, with no reload.

## How it works

### Budgets

| What | Budget |
|---|---|
| A change of metadata, to the running screen | Under 1 s, the backend's part included |
| First render of a page | A checked-in baseline |
| Size of the root entry point | A checked-in baseline |

A baseline is the number of the first measurement. A change may lower it.

A change of metadata crosses both halves of the
[runtime](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#runtime). The backend names the same
path from its side. The frontend's part starts when the
[metadata provider](https://github.com/TALXIS/metadata/blob/master/docs/platform/glossary.md#metadata-provider) learns
of the change, and refetches only what changed ([FDP-4](../data/data-providers.md#fdp-4)).

What a workload loads also depends on its entry points ([npm package](npm-package.md)). The kernel runs in the browser
behind the metadata provider, within its own
[budgets](https://github.com/TALXIS/metadata/blob/master/docs/design/structure/performance.md#budgets).

## Rules

- <a id="fpf-1"></a>FPF-1 DO meet every budget in [Budgets](#budgets), checked by a test in continuous integration
- <a id="fpf-2"></a>FPF-2 DO NOT let a change make the first render of a page slower, or the root entry point larger,
  than its checked-in baseline. Raising a baseline needs the maintainers' review
  ([CN-9](https://github.com/TALXIS/metadata/blob/master/docs/platform/contributing.md#cn-9))

## Related

- [npm package](npm-package.md): entry points, which decide what a workload loads
- [Data providers](../data/data-providers.md): how cached metadata follows a change
- [Kernel performance](https://github.com/TALXIS/metadata/blob/master/docs/design/structure/performance.md): the budgets
  of the kernel in the browser
