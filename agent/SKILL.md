---
name: talxis-frontend
description: Builds business app screens in React with the @talxis/frontend library (formerly @talxis/base-controls) — lists and editable tables, record forms, project plans with a Gantt chart, maps, checklists, command bars and controls of your own, in a Power Apps code app, a PCF control or any React app — and sets up, scripts and upgrades the ready-made grid controls on model-driven forms and views. Use when the project has @talxis/frontend, @talxis/base-controls or @talxis/client-libraries, or when a script works with a TALXIS grid (onDatasetControlInitialized, setConfig), and the user asks for a screen, list, table, form, plan, map or checklist, or for a change to one.
---

# @talxis/frontend

**Contract:** the screen is built from the library's controls, typechecks in strict mode and builds.
Local only: nothing is deployed or published.

## Ask the CLI first

In a Power Platform workspace the TALXIS CLI scaffolds the project; it has no documentation of this library.

```
txc workspace component create --help              # project templates (code app, PCF control, script library)
txc workspace control attach --help                # a packaged PCF control on a form
```

## Intent → where to start

| You want | Start with |
|---|---|
| a list, editable table, record form, project plan, map or checklist in a page or app written in React | [talxis-frontend](references/talxis-frontend.md) |
| your own reusable control on a form or list | [talxis-frontend-pcf](references/talxis-frontend-pcf.md) |
| different columns, colours or behaviour in a packaged grid on a form or view | [talxis-frontend-packaged-pcf](references/talxis-frontend-packaged-pcf.md) |
| code or a form on `@talxis/base-controls` 1.x brought up to date | [talxis-frontend-upgrade](references/talxis-frontend-upgrade.md) |

## Sequence

1. Read [talxis-frontend](references/talxis-frontend.md): it says which control fits, how the
   pieces go together, the rules that prevent most bugs, and which file covers what.
2. Set the project up with the file for where the code runs: `talxis-frontend-app.md` or
   `talxis-frontend-pcf.md`.
3. Read the file of each control you use, whole, before you write it. Read
   `talxis-frontend-data.md` before the first list or form.
4. Build from the outside in: shell, page, list, form, then changes to them.
5. Typecheck and build after each step, and look at the result in a browser when you can.

## Invariants

- A piece of UI the library has a control for is built with that control.
- Only the props, slots, hooks and modules the references show. What they do not cover is built
  from Fluent UI, or asked about; `node_modules/@talxis` is the last resort.
- One `App` at the root; in a PCF its entry renders it.
- Dates, amounts and numbers go through the context's formatting.
- A save the server refused is reported by the provider, never swallowed.

Details: [references/](references/) — start with talxis-frontend, which lists every file.
The skill is for projects that use the package; work on the library itself follows its own repository's rules.
