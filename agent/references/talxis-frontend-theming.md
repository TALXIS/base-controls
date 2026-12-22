# Colours and themes

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers the theme of an app: brand colours, dark mode, areas in another colour and colours for statuses.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Every control draws in one Fluent UI v8 theme, which you make from three colours and give to `App`. Read this to use a brand's colours, offer a dark mode, tint an area or colour a status. For colouring rows and cells of a grid read `talxis-frontend-grid-customize.md`; for the layout around the controls, `talxis-frontend-design.md`.

## An app in brand colours, light and dark

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import { mergeStyleSets, Toggle } from '@fluentui/react'
import { App, createThemeBuilder, DatasetControl, getTintColors, Grid, useTheme, type ITheme } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

const LIGHT_THEME = createThemeBuilder({ colors: { primary: '#0f7b8a', background: '#ffffff', text: '#12313a' } }).getTheme()
const DARK_THEME = createThemeBuilder({ colors: { primary: '#4fb3c2', background: '#1f2526', text: '#f2f6f7' } }).getTheme()

const loadDeals = async () => ({
    provider: new MemoryDataProvider({
        dataSource: [{ dealid: 'd1', name: 'Contoso: CRM rollout', value: 48000 }, { dealid: 'd2', name: 'Fabrikam: support plan', value: 12500 }],
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
        columns: [
            { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText },
            { name: 'value', displayName: 'Value', dataType: DataTypes.Currency },
        ],
    }),
})

const getNoticeStyles = (theme: ITheme, hue: string) => {
    const tint = getTintColors(hue, theme)
    return mergeStyleSets({
        notice: { margin: '12px 0', padding: '8px 12px', borderRadius: 4, border: `1px solid ${tint.border}`, background: tint.background, color: tint.text },
    })
}

//reads the theme it stands in, so it follows the switch
const Notice = (props: { hue: string; children: React.ReactNode }) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getNoticeStyles(theme, props.hue), [theme, props.hue])
    return <div className={styles.notice}>{props.children}</div>
}

const Deals = () => {
    const [isDark, setIsDark] = React.useState(() => window.matchMedia('(prefers-color-scheme: dark)').matches)
    const theme = isDark ? DARK_THEME : LIGHT_THEME
    return <App appTheme={theme}>
        <Toggle label='Dark mode' inlineLabel checked={isDark} onChange={(_, checked) => setIsDark(!!checked)} />
        <Notice hue={theme.palette.yellowDark}>Prices are fixed until the end of March.</Notice>
        {/* a mounted list keeps its theme, so it mounts again */}
        <DatasetControl.Root key={theme.id} stateKey='deals' onLoad={loadDeals} height='400px'>
            <DatasetControl.Body><Grid.ClientSide stateKey='grid' /></DatasetControl.Body>
        </DatasetControl.Root>
    </App>
}

ReactDOM.render(<Deals />, document.getElementById('root'))
```

- `background` decides between light and dark. The builder works out every other colour, the greys and the shadows from the three.
- Build a fixed theme once, outside the components. For colours that change use `useThemeBuilder({ colors })`, which returns the same object while they stay the same.
- **Give the list `key={theme.id}`.** `DatasetControl`, the grid and the others keep the theme they were mounted with. The new mount loads again and drops unsaved edits; the `stateKey`s keep the sorting, the filters and the column widths.
- Without `appTheme` the app is Fluent's blue on white. In a PCF `PcfApp` takes the theme from the host (`talxis-frontend-pcf.md`).

## Give an area its own colours

`ThemeProvider` draws a painted `div` with everything inside it in another theme. Tint the theme around it by a hue, or build one:

```tsx
const LicenceBanner = () => {
    const theme = useThemeBuilder({ theme: useTheme() }, { tint: { hue: '#d13438', strength: 'strong' } })
    return <ThemeProvider theme={theme}><MessageBar>The licence ends in 3 days.</MessageBar></ThemeProvider>
}

const DARK_COLORS = { primary: '#7f85f5', background: '#292929', text: '#ffffff' }
const HEADER_CLASS = mergeStyles({ padding: 12 })

const DarkHeader = (props: { children: React.ReactNode }) => {
    const theme = useThemeBuilder({ colors: DARK_COLORS })
    return <ThemeProvider theme={theme} className={HEADER_CLASS}>{props.children}</ThemeProvider>
}
```

Menus, callouts, tooltips, panels, dialogs and the lists of pickers open over the whole app, so the library draws them in the theme of `App`, not of the area. That works only for its own `Panel`, `Dialog`, `Callout`, `ContextualMenu`, `TooltipHost`, `CommandBar`, `ComboBox`, `DatePicker`, `TimePicker` and `TagPicker`: import them from `@talxis/frontend`, not from Fluent. For the `menuProps` of a Fluent button use `useSurfaceMenuProps(menuProps)`. To draw an area's popups in its own theme as well, wrap it in `AppThemeProvider` instead of `ThemeProvider`.

## Colour a status

Never write a fixed colour for text or a background: it fails in a dark theme. Take the hue from the theme's palette or from the record, and let the library work out the rest.

| Need | Use |
|---|---|
| The option of a record as a tag, like in the grid | `<Field.OptionSet label={option.label} color={option.color} />`, with the options from `getSelectedOptions(record.getValue(name), column)`, which gives `{ label, value, color? }[]` |
| A box or a chip in a hue | `getTintColors(hue, theme, strength?)`, which gives `{ background, border, text }` with text that reads on it |
| Text on a fill you cannot change | `getTextColorForBackground(color)`: black or white |
| A colour between two | `mixColors(color, base, weight)`: `0` is `base`, `1` is `color` |

| `strength` | Looks like |
|---|---|
| `'subtle'` (default) | A light wash with text in a shade of the hue: notices, tags, planner blocks |
| `'strong'` | A clear fill with tinted text: what must stand out |
| `'solid'` | The hue itself with black or white text: a bar, a badge |

The colour of an option is its `Color` in the column's `metadata.OptionSet`. The grid draws it with `enableOptionSetColors` (`talxis-frontend-grid.md`), a field with `EnableOptionSetColors` (`talxis-frontend-fields.md`).

## Change fonts or one colour of a theme

`edit` changes a copy of the finished theme. The key stands for the edit: put everything the edit reads in it, or the old result comes back.

```tsx
const useDenseTheme = (fontSize: number): ITheme => useThemeBuilder({ theme: useTheme() }, {
    edit: { key: `dense-${fontSize}`, edit: theme => { theme.fonts.medium.fontSize = fontSize } },
})
```

```ts
const createBrandTheme = (): ITheme => {
    const builder = createThemeBuilder({ colors: { primary: '#0f7b8a', background: '#ffffff', text: '#12313a' } })
    builder.edit('brand', theme => {
        theme.fonts.xLarge.fontWeight = 700
        theme.semanticColors.link = '#0b5d69'
    })
    return builder.getTheme()
}
```

## Reference

| Name | Does |
|---|---|
| `createThemeBuilder(source?)` | A builder: `colors` (`primary`, `background`, `text`; may be changed), `tint(hue, strength?)`, `edit(key, theme => …)`, `getTheme()` |
| `useThemeBuilder(source, { tint?: { hue, strength? }, edit?: { key, edit } })` | The theme itself, the same object while the source, the tint and the edit's key stay the same |
| `source` | `{ colors }`, `{ theme }` (start from a finished one) or `{ fluentDesignLanguage }` (what a PCF host hands over as `context.fluentDesignLanguage`) |
| `useTheme()` | The theme of the nearest provider. Throws without an `App` above |
| `useAppTheme()` | The theme of `App`, for a popup you draw yourself |
| `ThemeProvider` | `theme`, `applyTo?: 'element' \| 'none'` (`'none'` does not paint), and the attributes of a `div` |
| `ThemeContext` | `theme`: the same without an element, for many small items such as rows of a list |
| `AppThemeProvider` | As `ThemeProvider`, and the theme of the popups inside |

## Pitfalls

- **A CSS variable is not a colour here.** `var(--brand)` fails; pass a hex, `rgb()`, `hsl()` or named colour.
- **A tint drops the edits and fonts of the theme it starts from,** since it works the theme out again from three colours. Tint first, then `edit`. A grid tints its striped and coloured cells, so they lose the fonts of an `edit` too: set `enableZebra={false}`.
- **`useTheme` of `@fluentui/react`** gives the same colours but not the library's `ITheme`. Import `useTheme` and `ITheme` from `@talxis/frontend`.
- **A theme that did not come from the builder may have no `id`.** Then `key={theme.id}` changes nothing: use a key of your own, such as `isDark`.
