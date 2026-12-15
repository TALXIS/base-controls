# Theming

A theme is a Fluent UI v8 `ITheme` (colours, fonts, effects) that every control draws in, down to the menus and panels it opens. Generate one from three colours (primary, background, text) with the theme builder, set it once for the whole app with `App`'s `appTheme`, and give an area its own look with `ThemeProvider`. Read the theme in your own components with `useTheme()` and derive status colours with `getTintColors`.

## Imports

```ts
import { App, AppThemeContext, AppThemeProvider, createThemeBuilder, getSelectedOptions, getTextColorForBackground, getTintColors, mixColors, ThemeContext, ThemeProvider, useAppTheme, useTheme, useThemeBuilder } from '@talxis/base-controls'
import type { ITheme, IThemeBuilderFluentDesignState, IThemeBuilderSource, IThemeColors, IThemeContextProps, IThemeEdit, IThemeProviderProps, ITintColors, ITintStrength, IUseThemeBuilderParameters, ThemeBuilder } from '@talxis/base-controls'
```

Import `ITheme` from `@talxis/base-controls` (it extends Fluent's with `effects.underlined?`).

## Minimal usage

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { Grid, App, DatasetControl, useThemeBuilder } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const createDeals = () => new MemoryDataProvider({
    dataSource: [{ dealid: 'd1', name: 'Contoso: CRM rollout', value: 4000 }],
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: [
        { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText },
        { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
    ],
})

const BrandedDeals = () => {
    const [colors, setColors] = React.useState({ primary: '#0f7b8a', background: '#f4fafb', text: '#12313a' })
    //same object across renders while the colours stay the same
    const theme = useThemeBuilder({ colors })
    return <App appTheme={theme}>
        <input type='color' value={colors.primary} onChange={event => setColors({ ...colors, primary: event.target.value })} />
        {/* a control reads the theme as it mounts: remount on change */}
        <DatasetControl.Root key={theme.id} onLoad={async () => ({ provider: createDeals() })} height='400px'>
            <DatasetControl.Body>
                <Grid.ClientSide />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </App>
}

ReactDOM.render(<BrandedDeals />, document.getElementById('root'))
```

## API

### Providers

| Name | Props | Notes |
|---|---|---|
| `App` | `appTheme?: ITheme`, `className?` and the rest (`setup.md`) | The root of every app. Its `appTheme` is the application's theme; it renders an `AppThemeProvider` with it |
| `AppThemeProvider` | `theme?: ITheme`, `applyTo?: 'element' \| 'none'` (default `'element'`), `className`, `style`, any `div` attribute, `ref` | The application's theme. Sets `AppThemeContext` (surfaces: callouts, menus, tooltips, panels, dialogs, pickers) and themes and paints its `div`. Required above every control; `App` renders one, so use it yourself only for an area whose surfaces need another application theme |
| `ThemeProvider` | same as above | An area in another theme (a dark banner, a card). Renders a `div` painted with `bodyBackground`, `bodyText` and the theme's font unless `applyTo='none'`. Does not change the app theme |
| `ThemeContext` | `theme?: ITheme`, `children` | Same theming as `ThemeProvider` without an element; cheap enough per list item or grid cell |
| `AppThemeContext` | `React.Context<ITheme \| undefined>` | Raw context; prefer `useAppTheme()` |

Without `theme`, each provider takes the Fluent theme above it, else the builder's default (`#0078d4` on `#ffffff`, text `#323130`). The theme is passed through as is; nothing is merged into it.

### Hooks

| Name | Signature | Notes |
|---|---|---|
| `useTheme()` | `() => ITheme` | Nearest `ThemeProvider`/`ThemeContext` theme; throws outside an `AppThemeProvider` (and so outside `App`) |
| `useAppTheme()` | `() => ITheme` | The app theme; throws `Base Controls need an AppThemeProvider above them` outside `App` or an `AppThemeProvider` |
| `useThemeBuilder(source, parameters?)` | `(IThemeBuilderSource, IUseThemeBuilderParameters) => ITheme` | Memoised on `source.theme`, the three colours, `tint.hue`, `tint.strength`, `edit.key` |

`IThemeBuilderSource = { colors: IThemeColors } | { theme: ITheme } | { fluentDesignLanguage: IThemeBuilderFluentDesignState }`; `IThemeBuilderFluentDesignState` is a PCF host's `ComponentFramework.FluentDesignState` plus `v8FluentOverrides?: PartialTheme`, merged over the theme generated from the v9 tokens

`IUseThemeBuilderParameters = { tint?: { hue: string; strength?: ITintStrength }; edit?: IThemeEdit }`, `IThemeEdit = { key: string; edit: (theme: ITheme) => void }`

### Builder

`createThemeBuilder(source?: IThemeBuilderSource): ThemeBuilder`

| Member | Signature | Notes |
|---|---|---|
| `colors` | `IThemeColors` (getter) | `{ primary, background, text }` it generates from |
| `tint(hue, strength?)` | `(string, ITintStrength = 'subtle') => void` | Tints background and text by a hue; `'solid'` also sets primary to the tint's text |
| `edit(key, edit)` | `(string, (theme: ITheme) => void) => void` | Mutate a copy of the built theme; applied in call order; cached by `key` |
| `getTheme()` | `() => ITheme` | Builds; generated themes are cached by colours and carry `id` `primary_background_text` |

Colours: hex, `rgb()`, `hsl()` or CSS names. Not CSS variables. Dark themes are detected from the background and get Fluent v9-like neutrals and shadows.

### Colour helpers

| Name | Signature | Returns |
|---|---|---|
| `getTintColors(hue, theme, strength?)` | `(string, { semanticColors: { bodyBackground, bodyText } }, ITintStrength = 'subtle') => ITintColors` | `{ background, border, text }` for the hue on that theme (light or dark); text reaches 4.5:1. `'subtle'` = wash behind theme text, `'strong'` = fill with tinted text, `'solid'` = the hue under white/black text |
| `getTextColorForBackground(color)` | `(string) => string` | `'#ffffff'` where it reaches 4.5:1, else the better of `'#ffffff'` and `'#000000'` |
| `mixColors(color, base, weight)` | `(string, string, number) => string` | Hex mix; `weight` 0 = `base`, 1 = `color` |

### Option set colours

Each option in `column.metadata.OptionSet` may carry `Color` (hex). Shown when:

| Where | Switch |
|---|---|
| `Grid.ClientSide` / `Grid` cells | `enableOptionSetColors` prop (on by default in `TaskGrid` and `Checklist`) |
| `OptionSet`, `MultiSelectOptionSet` field controls | `parameters.EnableOptionSetColors: { raw: true }` |
| Your own component | `getSelectedOptions(value, column)` (from the root) returns `{ label, value, color }[]`; draw with `getTintColors(color, useTheme())` |

The grid draws the colour through `getTintColors`, so a light hue still reads on a dark theme.

## Extension points

- Grid cell/row/header themes: `grid.cells.hooks.theme.add((builder, { record }) => builder.tint(hue, 'strong'))` (a `ThemeBuilder` per cell). See the grid reference.
- `ThemeBuilder.edit(key, fn)` / `useThemeBuilder(source, { edit })`: the supported way to change fonts, effects or single palette/semantic slots of a built theme.

## Recipes

**To build from brand colours:** `const theme = useThemeBuilder({ colors: { primary: '#5B5FC7', background: '#ffffff', text: '#242424' } })`, then `<App appTheme={theme}>`.

**To build a dark theme:** `useThemeBuilder({ colors: { primary: '#7f85f5', background: '#292929', text: '#ffffff' } })`

**To follow the Power Apps host's theme in a PCF:**
```tsx
const theme = React.useMemo(() => createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme(), [context.fluentDesignLanguage])
```
`PcfApp` does this for you.

**To tint an area by a hue:**
```tsx
const LicenceAlert = () => {
    const alert = useThemeBuilder({ theme: useTheme() }, { tint: { hue: '#d13438', strength: 'strong' } })
    return <ThemeProvider theme={alert}><Text>Licence expires in 3 days.</Text></ThemeProvider>
}
```

**To change fonts (edit):**
```tsx
const FONT_SIZE = 12
//the key names everything the edit reads
const compact = useThemeBuilder({ theme: useTheme() }, { edit: { key: 'compact-' + FONT_SIZE, edit: theme => { theme.fonts.medium.fontSize = FONT_SIZE } } })
```

**To build outside React:**
```ts
const createAlertTheme = (theme: ITheme) => {
    const builder = createThemeBuilder({ theme })
    builder.tint('#d13438', 'strong')
    builder.edit('bold', theme => { theme.fonts.medium.fontWeight = 600 })
    return builder.getTheme()
}
```

**To draw your own component in the current theme:**
```tsx
const getTotalStyles = (theme: ITheme) => mergeStyleSets({
    root: { padding: 12, background: theme.semanticColors.bodyStandoutBackground, color: theme.semanticColors.bodyText, borderBottom: `1px solid ${theme.semanticColors.bodyDivider}` },
    label: { color: theme.semanticColors.bodySubtext },
})
const Total = (props: { label: string; value: string }) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getTotalStyles(theme), [theme])
    return <div className={styles.root}><span className={styles.label}>{props.label}</span> {props.value}</div>
}
```

**To draw a status tag that reads on light and dark:**
```tsx
const getStageTagStyles = (colors: ITintColors) => mergeStyleSets({
    tag: { padding: '2px 8px', borderRadius: 4, background: colors.background, color: colors.text, border: `1px solid ${colors.border}` },
})
const StageTag = (props: { name: string; hue: string }) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getStageTagStyles(getTintColors(props.hue, theme, 'subtle')), [props.hue, theme])
    return <span className={styles.tag}>{props.name}</span>
}
```

**To open a popup in the app theme (not the local `ThemeProvider`'s):**
```tsx
import { IconButton } from '@fluentui/react'
import { Callout } from '@talxis/base-controls'
const Help = () => {
    const [isOpen, setIsOpen] = React.useState(false)
    const buttonRef = React.useRef<HTMLElement>(null)
    return <>
        <IconButton elementRef={buttonRef} iconProps={{ iconName: 'Help' }} ariaLabel='Help' title='Help' onClick={() => setIsOpen(true)} />
        {/* Fluent's ICalloutProps; drawn in useAppTheme() */}
        {isOpen && <Callout target={buttonRef} onDismiss={() => setIsOpen(false)}>Opens over the whole app.</Callout>}
    </>
}
```

**To show two themes side by side:** wrap each half in its own `ThemeProvider theme={...}`; the app theme stays on `App`.

**To draw an area's menus and dialogs in another theme too:** wrap the area in `<AppThemeProvider theme={darkTheme}>` inside `App`.

## Pitfalls

- **Theme change does not show.** Controls read the theme when they mount. Remount with `key={theme.id}` (generated themes have a stable `id`; a theme passed through unchanged via `{ theme }` may have none, so key on something you control then).
- **Menus/panels ignore a local `ThemeProvider`.** Surfaces always draw in the app theme. Use base-controls' `Callout`, `ContextualMenu`, `TooltipHost`, `Panel`, `Dialog`, `ComboBox`, `DatePicker`, `TimePicker`, `TagPicker`, `CommandBar` or `useSurfaceMenuProps(menuProps)` instead of Fluent's, or theme your own surface with `useAppTheme()`.
- **`useTheme` from `@fluentui/react`** does not enforce the app theme and returns Fluent's type; import `useTheme` from `@talxis/base-controls`.
- **Tint/colour change drops earlier edits.** Tinting a `{ theme }` source regenerates it from its three colours: fonts and earlier edits are lost. Re-apply them with `edit`.
- **Edit not applied after a change.** `useThemeBuilder` caches by `edit.key`; if the edit reads a variable, put it in the key.
- **CSS variables as colours** (`var(--brand)`) fail to parse; pass resolved colours.
- **`ThemeProvider` per list item is slow.** Use `ThemeContext` (no element, cached per theme) for many small items.
- **Option colours not drawn.** Each option needs a `Color` and the grid needs `enableOptionSetColors`; the field controls need `EnableOptionSetColors.raw === true`.
