# Page layout and design

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers everything around its controls: the app shell, page layout, height, Fluent UI rules and narrow screens.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

The library draws records. The navigation, header, pages, headings and empty states around them are yours, built from Fluent UI v8 (`@fluentui/react`), the design system the controls are drawn in. Follow the rules here and the app looks like one product. Colours and dark mode: `talxis-frontend-theming.md`.

## Fill the window

A control with `height='100%'` is as tall as the box around it, so every box from `<html>` down needs a height:

1. `html, body, #root { height: 100%; margin: 0; }` in `index.html`.
2. `App`'s `className` is a full-height flex column: `mergeStyles({ height: '100%', display: 'flex', flexDirection: 'column' })`.
3. Each box in between takes the rest: `flex: 1, minHeight: 0` in a flex column, `minmax(0, 1fr)` in a grid. Without `minHeight: 0` the box grows with the rows and the page scrolls instead of the grid.
4. The control has `height='100%'`. Its rows scroll while the header and navigation stay put.

Never `position: fixed`, `100vh` or a height worked out in code. A control that collapses or stretches the page has a box above it that misses step 3; walk up from the control and fix the first one.

## An app shell

The library has no shell control yet, so build it: a bar in the brand colour with the app's name and app-wide commands, navigation on the left, the page in the rest. An app with a single page needs no navigation and no bar; let its list fill the window.

```tsx
import * as React from 'react'
import { mergeStyleSets, Text } from '@fluentui/react'
import { createDarkTheme, createLightTheme, FluentProvider, NavDrawer, NavDrawerBody, NavItem, type BrandVariants, type Theme } from '@fluentui/react-components'
import { Money20Regular, TaskListLtr20Regular } from '@fluentui/react-icons'
import { getTextColorForBackground, mixColors, Ribbon, ThemeProvider, useTheme, useThemeBuilder, type IRibbonCommand, type ITheme } from '@talxis/frontend'

const BRAND_STEPS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160]

//v9's brand ramp from the app theme's primary colour, which is step 80
const createNavTheme = (theme: ITheme): Theme => {
    const primary = theme.palette.themePrimary
    const brand = Object.fromEntries(BRAND_STEPS.map(step => [step, step <= 80 ? mixColors(primary, '#000000', step / 80) : mixColors(primary, '#ffffff', (160 - step) / 80)])) as unknown as BrandVariants
    const base = theme.isInverted ? createDarkTheme(brand) : createLightTheme(brand)
    return { ...base, fontFamilyBase: theme.fonts.medium.fontFamily ?? base.fontFamilyBase }
}

const loadAppCommands = async (): Promise<IRibbonCommand[]> => [
    { id: 'help', label: 'Help', icon: { name: 'Help', only: true }, onExecute: () => { window.open('/help') } },
]

const getShellStyles = () => mergeStyleSets({
    root: { flex: 1, minHeight: 0, display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr)', gridTemplateColumns: 'auto minmax(0, 1fr)' },
    bar: { gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 16, height: 48, padding: '0 16px' },
    actions: { flex: 1, minWidth: 0 },
    nav: { display: 'flex', minHeight: 0 },
    page: { minWidth: 0, minHeight: 0, overflow: 'hidden' },
})

interface IShellProps {
    page: string
    onPageChange: (page: string) => void
    children: React.ReactNode
}

export const Shell = (props: IShellProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getShellStyles(), [])
    const navTheme = React.useMemo(() => createNavTheme(theme), [theme])
    const onBrand = getTextColorForBackground(theme.palette.themePrimary)
    const barTheme = useThemeBuilder({ colors: { primary: onBrand, background: theme.palette.themePrimary, text: onBrand } })
    return <div className={styles.root}>
        <ThemeProvider theme={barTheme} className={styles.bar}>
            <Text variant='large'>Sales</Text>
            <Ribbon.Root className={styles.actions} align='end' onLoad={loadAppCommands} />
        </ThemeProvider>
        <FluentProvider theme={navTheme} className={styles.nav}>
            <NavDrawer open type='inline' selectedValue={props.page} onNavItemSelect={(_event, data) => props.onPageChange(data.value)}>
                <NavDrawerBody>
                    <NavItem value='deals' icon={<Money20Regular />}>Deals</NavItem>
                    <NavItem value='tasks' icon={<TaskListLtr20Regular />}>Tasks</NavItem>
                </NavDrawerBody>
            </NavDrawer>
        </FluentProvider>
        <main className={styles.page}>{props.children}</main>
    </div>
}
```

Render it directly inside `App`, with the page's list at `height='100%'` as its child. The navigation is the one place for Fluent v9 (`npm install @fluentui/react-components @fluentui/react-icons`): v8's `Nav` looks dated beside the controls. It needs the `FluentProvider`, or it renders without styles.

## Which component

| The page needs | Use |
|---|---|
| Two to four areas in little room | Fluent `Pivot` with `headersOnly` above the page, instead of the drawer |
| Tabs inside a page | Fluent `Pivot` |
| A path back up | Fluent `Breadcrumb` |
| Spacing and simple layout | Fluent `Stack` with `tokens={{ childrenGap: 12 }}`; CSS grid in `mergeStyleSets` for the rest |
| Headings and text | Fluent `Text` with a `variant` |
| Buttons not about records | Fluent `PrimaryButton`, `DefaultButton`, `IconButton` |
| A bar of commands | the library's `Ribbon` or `CommandBar` (`talxis-frontend-ribbon.md`) |
| A side panel, dialog, menu, tooltip, callout, combo box, date picker | the library's `Panel`, `Dialog`, `ContextualMenu`, `TooltipHost`, `Callout`, `ComboBox`, `DatePicker`: Fluent's props, drawn in the app's theme, which Fluent's own are not |
| A message about the page | Fluent `MessageBar`; one about a list or form goes to that control's notifications |
| A card, a labelled value, a coloured status, a progress bar | the library's `Card`, `Field.Value`, `Field.OptionSet`, `Field.Progress` (`talxis-frontend-own-control.md`) |
| Waiting | the library's `Spinner`; controls show their own loading |
| Nothing here yet | a centred `Stack` with a `Text` and one `PrimaryButton` that creates the first item |

## Rules for the look

- **A page that shows a list is only the list.** No padding, border, title or description around it: the control draws its own header and spacing, its view name is the page's title, and the navigation shows where the user is.
- **No tiles above a list** with totals and counts worked out by hand. They go stale when the user filters. Use the grid's totals row and groups.
- **Padding is for your own pages** of text, cards or a form: 16 or 24 on the page, gaps on a 4 px grid (4, 8, 12, 16, 24, 32).
- **Text sizes** come from `Text variant`: one `xLarge` title (`as='h1'`) on a page of your own, `mediumPlus` for sections, `medium` for text, `small` for details.
- **Colours** come from `useTheme()` of `@talxis/frontend`: `theme.semanticColors.bodyText`, `bodyDivider`, `bodyStandoutBackground`, `errorText`, `theme.palette.themePrimary`. Status colours come from `getTintColors`. No hex values.
- **Secondary text** (a date, a hint) is `mixColors(theme.semanticColors.bodyText, theme.semanticColors.bodyBackground, 0.7)`, which reads on a light and a dark page. `bodySubtext` and the `neutral…` greys of the light theme are too pale for text; keep them for icons and lines.
- **One primary button** per view; the rest are default buttons or commands.
- **Sentence case**: "New deal", not "New Deal".
- **Icons**: `iconProps={{ iconName: 'Add' }}`. An icon-only button has a `title` and an `ariaLabel`.
- **Styles** in a `mergeStyleSets` set made from the theme and memoised. No CSS files, no inline style objects, no Tailwind, Bootstrap or Material UI, and no raw `<button>`, `<input>` or `<table>`.
- **Fluent v9** only in the navigation: its buttons, inputs and dialogs do not follow the controls' theme.
- **Keyboard**: everything a mouse can do works with keys, and every input has a label.

```tsx
import * as React from 'react'
import { mergeStyleSets, Text } from '@fluentui/react'
import { mixColors, useTheme, type ITheme } from '@talxis/frontend'

const getAboutStyles = (theme: ITheme) => mergeStyleSets({
    root: { padding: 24, display: 'flex', flexDirection: 'column', gap: 12 },
    note: { color: mixColors(theme.semanticColors.bodyText, theme.semanticColors.bodyBackground, 0.7) },
})

export const About = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getAboutStyles(theme), [theme])
    return <div className={styles.root}>
        <Text as='h1' variant='xLarge'>About this app</Text>
        <Text className={styles.note}>Prices are without tax.</Text>
    </div>
}
```

## Narrow screens and phones

The controls fit themselves: the header of a `DatasetControl` and every `Ribbon` drop to icons and an overflow menu, and form sections drop to fewer columns. For parts of your own:

| Use | For |
|---|---|
| `useCompact()` | `true` when the nearest provider ran out of room; `false` without one |
| `WrapCompactProvider` | A row (`div` props) that goes compact when its children would wrap. It must be allowed to: `display: 'flex', flexWrap: 'wrap'` |
| `useCompactItem()` | Call it in an item of that row that can disappear, so the others try their full size again |
| `BreakpointCompactProvider` | A box that is compact up to `maxCompactWidth` (479 when left out) |

```tsx
import { DefaultButton, IconButton, mergeStyles } from '@fluentui/react'
import { TooltipHost, useCompact, WrapCompactProvider } from '@talxis/frontend'

const ROW_CLASS = mergeStyles({ display: 'flex', flexWrap: 'wrap', gap: 8 })

const Action = (props: { text: string; iconName: string }) => useCompact()
    ? <TooltipHost content={props.text}><IconButton iconProps={{ iconName: props.iconName }} ariaLabel={props.text} /></TooltipHost>
    : <DefaultButton text={props.text} iconProps={{ iconName: props.iconName }} />

export const Actions = () => <WrapCompactProvider className={ROW_CLASS}>
    <Action text='New note' iconName='Add' />
    <Action text='Share' iconName='Share' />
</WrapCompactProvider>
```
