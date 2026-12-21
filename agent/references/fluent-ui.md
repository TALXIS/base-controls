# Fluent UI

base-controls draws records: lists, grids, forms, task plans, maps, checklists. Everything around them, such as the app's navigation, its header, page layout, headings, tabs, buttons that are not about records, empty states and messages, comes from Fluent UI v8 (`@fluentui/react`), the design system the controls are drawn in. Build that part from Fluent components and follow Fluent's design rules, so the app looks like one product with the controls inside it. The one exception is the app's navigation, which uses Fluent UI v9's `NavDrawer` (`@fluentui/react-components`).

## An app shell

The library has no app shell control yet, so build the top bar and the navigation as below until it does. The top bar is in the app's brand colour, with the logo and the app's name on the left and a ribbon of app-wide actions on the right. The navigation runs down the left, and the page fills the rest of the window:

```tsx
import React from 'react'
import { mergeStyleSets, Text } from '@fluentui/react'
import { BrandVariants, createDarkTheme, createLightTheme, FluentProvider, NavDrawer, NavDrawerBody, NavItem, Theme } from '@fluentui/react-components'
import { Money20Regular, TaskListLtr20Regular } from '@fluentui/react-icons'
import { getTextColorForBackground, IRibbonCommand, ITheme, mixColors, Ribbon, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'

const BRAND_STEPS = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160]

//v9's brand ramp from the app theme's primary colour, which is step 80
const createNavTheme = (theme: ITheme): Theme => {
    const primary = theme.palette.themePrimary
    const brand = Object.fromEntries(BRAND_STEPS.map(step => [step, step <= 80 ? mixColors(primary, '#000000', step / 80) : mixColors(primary, '#ffffff', (160 - step) / 80)])) as unknown as BrandVariants
    const base = theme.isInverted ? createDarkTheme(brand) : createLightTheme(brand)
    return { ...base, fontFamilyBase: theme.fonts.medium.fontFamily ?? base.fontFamilyBase }
}

const loadAppCommands = async (): Promise<IRibbonCommand[]> => [
    { id: 'new', label: 'New deal', icon: { name: 'Add' }, onExecute: () => { } },
    { id: 'help', label: 'Help', icon: { name: 'Help', only: true }, onExecute: () => { } },
]

//colours come from the theme, so the shell follows App's appTheme and dark mode
const getShellStyles = (theme: ITheme) => mergeStyleSets({
    //App's div is a flex column of the window's height: the shell takes all of it
    root: { flex: 1, minHeight: 0, display: 'grid', gridTemplateRows: 'auto minmax(0, 1fr)', gridTemplateColumns: 'auto minmax(0, 1fr)' },
    bar: { gridColumn: '1 / -1', display: 'flex', alignItems: 'center', gap: 16, height: 48, padding: '0 16px' },
    brand: { display: 'flex', alignItems: 'center', gap: 12, flex: '0 0 auto' },
    actions: { flex: 1, minWidth: 0 },
    //FluentProvider's div: the drawer stretches to the row's height
    nav: { display: 'flex', minHeight: 0 },
    //no padding and no title: the page's list draws its own header, and its view picker names the page
    content: { display: 'flex', flexDirection: 'column', minHeight: 0 },
    //the page's height, for a control with height='100%'
    region: { flex: 1, minHeight: 0 },
})

export const Shell = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getShellStyles(theme), [theme])
    const navTheme = React.useMemo(() => createNavTheme(theme), [theme])
    //the bar's own theme: the brand colour as its background, with text that reads on it
    const onBrand = getTextColorForBackground(theme.palette.themePrimary)
    const barTheme = useThemeBuilder({ colors: { primary: onBrand, background: theme.palette.themePrimary, text: onBrand } })
    const [page, setPage] = React.useState('deals')
    return <div className={styles.root}>
        <ThemeProvider theme={barTheme} className={styles.bar}>
            <div className={styles.brand}>
                {/* the app's logo, such as <img src='/logo.svg' height={24} alt='' /> */}
                <Text variant='large'>Sales</Text>
            </div>
            <Ribbon.Root className={styles.actions} align='end' onLoad={loadAppCommands} />
        </ThemeProvider>
        <FluentProvider theme={navTheme} className={styles.nav}>
            <NavDrawer open type='inline' selectedValue={page} onNavItemSelect={(_event, data) => setPage(data.value)}>
                <NavDrawerBody>
                    <NavItem value='deals' icon={<Money20Regular />}>Deals</NavItem>
                    <NavItem value='tasks' icon={<TaskListLtr20Regular />}>Tasks</NavItem>
                </NavDrawerBody>
            </NavDrawer>
        </FluentProvider>
        <main className={styles.content}>
            <div className={styles.region}>
                {/* the page's control, such as <DatasetControl.Root onLoad={...} height='100%'> */}
            </div>
        </main>
    </div>
}
```

Render it inside `App`, laid out to fill the window as below.

## Filling the window

A control with `height='100%'` is as tall as the box around it, so every box from `<html>` down to the control needs a height. Set the chain up once:

```tsx
//index.html: <style>html, body, #root { height: 100%; margin: 0; }</style>
import ReactDOM from 'react-dom'
import { mergeStyles } from '@fluentui/react'
import { App } from '@talxis/base-controls'

//App's className goes on the div it paints, which becomes a flex column of the window's height
const APP_CLASS = mergeStyles({ height: '100%', display: 'flex', flexDirection: 'column' })

ReactDOM.render(<App className={APP_CLASS}><Shell /></App>, document.getElementById('root'))
```

Below `App`, each box hands its height on:

- A box that takes the rest of a flex column: `flex: 1, minHeight: 0`. In a grid, size the track `minmax(0, 1fr)`.
- The box around a control: `flex: 1, minHeight: 0`, with the control at `height='100%'`. The grid then scrolls inside itself while the app's header and the navigation stay put.
- A box that scrolls on its own, such as the navigation or a long form: `overflowY: 'auto'` on that box.

`minHeight: 0` (and `minWidth: 0` across) lets a flex or grid child shrink below its content; without it a grid grows the page instead of scrolling.

## What to use

| The app needs | Use |
|---|---|
| Navigation between the app's areas | Fluent v9's `NavDrawer` with `NavItem`s (`NavSectionHeader` for groups, `NavCategory` for a nested level) in a `FluentProvider` with the app's theme, as in the shell above, also a placeholder until the library's app shell; with two to four areas and little room, a v8 `Pivot` with `headersOnly` above the page |
| The app's top bar | A `ThemeProvider` in the brand colour with the logo and the app's name on the left and base-controls' `Ribbon` (`align='end'`) of app-wide actions on the right, as in the shell above; a placeholder until the library has an app shell control |
| A path back up a drill-down | Fluent `Breadcrumb` |
| Tabs inside one page | Fluent `Pivot` |
| Page and section layout | Fluent `Stack` with `tokens` (`childrenGap`, `padding`); CSS grid through `mergeStyleSets` for a shell |
| Titles and text on a page of your own | Fluent `Text` with its `variant`; `Separator` between sections. A list page has no title of its own |
| A button not tied to records | Fluent `PrimaryButton`, `DefaultButton`, `IconButton`, `ActionButton` |
| A message about the whole page | Fluent `MessageBar`; messages about a list or form go to the control's `Notifications` |
| Waiting | base-controls' `Spinner`; a control shows its own loading |
| A side panel or a dialog | base-controls' `Panel`, `Dialog`, with a control inside |
| A menu, tooltip, callout or picker | base-controls' `ContextualMenu`, `TooltipHost`, `Callout`, `ComboBox`, `DatePicker`, `TimePicker`, `TagPicker`; `useSurfaceMenuProps(menuProps)` for a Fluent button's `menuProps` |
| People | Fluent `Persona`, `Facepile` |
| Nothing to show yet | A centred `Stack` with a `Text` and one `PrimaryButton` that creates the first item |

Records, values and record actions stay with the controls (`SKILL.md`, "Build with the library's controls"). Fluent is for what they do not cover.

## Fluent's design rules

- **Colours** come from the theme: `useTheme()` from `@talxis/base-controls`, then `theme.semanticColors` (`bodyText`, `bodyDivider`, `bodyBackground`, `errorText`, …) and `theme.palette`. Never a hex value in your styles; `getTintColors` gives status colours (`theming.md`).
- **Spacing** is on a 4px grid: 4, 8, 12, 16, 20, 24, 32, 48. Use `Stack` tokens for the gaps between items.
- **A list page has no padding.** When a page shows a `DatasetControl` (a grid, a task plan, a map, a checklist), its box fills the content area edge to edge: the control draws its own header, spacing and borders. Padding around content is for pages of text, cards or a form of your own.
- **A list page has no title or description above it.** The control's header already names what is shown: its view picker ("Open orders") is the page's title, and the navigation shows where the user is. Describe a view in its name, not in a line of text over the list.
- **Type** is Fluent's ramp, through `Text variant`: one `xLarge` title on a page of your own, `large` or `mediumPlus` for sections, `medium` for body, `small` for secondary text. No font sizes or families of your own.
- **One primary action per view.** One `PrimaryButton`; the rest are `DefaultButton` or commands in a `CommandBar`.
- **Icons** are Fluent's icon names through `iconProps={{ iconName: 'Add' }}`; `App` loads the font. An icon-only button has an `ariaLabel` and a `title`.
- **Words** are in sentence case: "New deal", not "New Deal".
- **Styles** live in a `mergeStyleSets` style set built from the theme, memoised in the component; no inline style objects, no CSS files, no class names of your own.
- **Accessibility**: every input has a label, a page of your own has one `h1` (`Text as='h1'`), and everything works from the keyboard.

## Pitfalls

- **Another UI kit or CSS framework** (Material UI, Bootstrap, Tailwind) breaks the look and the theme. Use Fluent v8, and Fluent v9 only for the navigation.
- **Fluent v9 beyond the navigation**: its buttons, inputs, dialogs and menus do not follow the controls' v8 theme. Use v9's `Nav…` components and `@fluentui/react-icons` icons inside them, nothing else from v9.
- **v8's `Nav`** looks dated next to the controls. Use v9's `NavDrawer`.
- **A v9 component without its `FluentProvider`** renders unstyled. Wrap the navigation in `FluentProvider` with `createNavTheme(theme)`, so it follows `App`'s brand colour and dark mode.
- **`position: 'fixed'`, `100vh` or a height worked out in code** to make a page fill the window breaks as soon as something sits above it. Give every box a height instead ("Filling the window").
- **A heading and a description over a list** ("Orders", "Keg orders from brewing to delivery.") repeat the view picker and push the rows down. Leave them out.
- **Padding around a list** (`padding: 24` on the page's content) frames the grid in an empty margin and wastes rows. Leave the list's box unpadded.
- **A control that collapses or grows the page**: a box between `App` and the control has no height or no `minHeight: 0`. Walk up from the control and fix the first one.
- **Summary tiles above a list** (totals, counts, income and expenses) computed by hand go stale when the user filters, and duplicate the grid. Use the grid's totals row and grouping (`grid.md`).
- **Raw `<button>`, `<input>`, `<select>` or `<table>`** miss the theme, focus and keyboard behaviour. Use the Fluent component, or the control that covers it.
- **A Fluent `Panel`, `Dialog`, `Callout` or `ContextualMenu`** does not draw in the app theme. Use base-controls' version, which takes the same props.
- **`useTheme` from `@fluentui/react`** does not follow the app theme. Import `useTheme` from `@talxis/base-controls`.
- **`initializeIcons()`** is already called by `App`; do not call it yourself.
