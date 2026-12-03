# @talxis/base-controls

[![npm](https://img.shields.io/npm/v/@talxis/base-controls)](https://www.npmjs.com/package/@talxis/base-controls)

A set of React components made specifically to work with the [Power Apps Component Framework (PCF)](https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview). Each supported PCF binding datatype has its own React component, so you can render fully functional Power Apps controls—like Lookups, DateTimes, and Decimals—as standard React components in both Portal and Power Apps.

## Why Base Controls?

Before this package, embedding a nested `Lookup` or other native control inside your PCF required the Nested PCF API, which didn't support binding updates and was cumbersome to work with. With Base Controls you simply render a React component and update its props to trigger a rerender:

```jsx
<Lookup
    context={context}
    parameters={{
        value: {
            raw: [{ entityType: 'account', id: '000', name: 'Account 1' }],
            attributes: { Targets: ['account'] },
            getAllViews: async (entityName) => {
                return [{ viewId: '000', viewName: 'View 1', isDefault: true }];
            }
        }
    }}
/>
```

More sophisticated controls like `Lookup` or `DateTime` also expose custom hooks, so you can use the business logic while building your own presentation layer.

Base Controls handle the many small details that are easy to overlook—number formatting from User Settings, decimal/group separators, precision, error states, translations, and more—so every control behaves consistently without extra effort.

## Available Controls

| Control | Description |
|---|---|
| `Decimal` | Decimal, currency and whole number fields |
| `DateTime` | Date and time picker |
| `Lookup` | Entity lookup field |
| `OptionSet` | Single-select option set |
| `MultiSelectOptionSet` | Multi-select option set |
| `TwoOptions` | Boolean / two-option toggle |
| `TextField` | Single-line and multi-line text |
| `Duration` | Duration field |
| `Grid` | Data grid |
| `DatasetControl` | Dataset-based control |
| `Form` | React-composed form runtime for building record-driven forms out of the field controls above, plus a FormXml-driven variant for model-driven app forms |

## Quick Start

Install the package:

```bash
npm install @talxis/base-controls
```

Then import and use a control:

```tsx
import { Decimal } from '@talxis/base-controls';

const [value, setValue] = React.useState<number | null>(3000);

return (
    <Decimal
        context={context}
        onNotifyOutputChanged={(outputs) => setValue(outputs.value ?? null)}
        parameters={{
            value: { raw: value, type: 'Decimal' }
        }}
    />
);
```

See the [Usage Guide](./docs/usage.md) for detailed examples covering precision, error handling, translations, component prop overrides, and context method overrides.

## Documentation

- [**Usage Guide**](./docs/usage.md) — How to use Base Controls in your PCF, including extensibility and advanced examples
- [**Developing**](./docs/developing.md) — Running a local build in PCF or Portal, and troubleshooting
- [**Releasing**](./docs/releasing.md) — How to create a new release and publish to NPM

## Storybook

[talxis.github.io/base-controls](https://talxis.github.io/base-controls) has a page for every field and control, each showing it working one feature at a time with code you can edit and copy, a guide to each way of customising them, and example apps built from them. Every example can be changed by asking the built-in AI assistant. The assistant hands a prompt with the library's manual and your code to the AI chat you already use and applies the reply you paste back, so it needs no key. It can also ask a model on your computer through Ollama or LM Studio.

## Building with a coding agent

The package ships a knowledge base for coding agents in `agent/`: every control, its props, slots, hooks and modules, with recipes and pitfalls. Install it into your project:

```bash
npx base-controls-agent
```

This adds it as a Claude Code skill in `.claude/skills/base-controls` and a section in `AGENTS.md` that points other agents (Copilot, Cursor, Codex) at it. Run it again after upgrading the package. `npx base-controls-agent --help` lists the options.

## License

See [LICENSE.md](./LICENSE.md) for details.