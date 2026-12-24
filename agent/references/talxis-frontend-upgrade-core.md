# Upgrade the root, theme, labels and field controls from 1.x

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers what became of the PCF context, themes, labels, utilities and field controls of `@talxis/base-controls` 1.x.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Read this when 1.x code starts a PCF, derives a theme, translates labels, renders a field control on its own, or builds a control with `useControl`. Packages, imports and changed record values come first, in `talxis-frontend-upgrade.md`. A PCF that uses `DatasetAdapter` or `VirtualDatasetAdapter` is in `talxis-frontend-upgrade-dataset.md`, one with `PcfXrmFormAdapter` in `talxis-frontend-upgrade-form.md`.

## The root of a PCF

```tsx 1.x
export class ColorPicker implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container!: HTMLDivElement
    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement) {
        this._container = container
        initializeIcons()
    }
    public updateView(context: ComponentFramework.Context<IInputs>) {
        ReactDOM.render(<PcfContextProvider context={context}>
            <ThemeWrapper fluentDesignLanguage={context.fluentDesignLanguage} className={className}>
                <Editor context={context} />
            </ThemeWrapper>
        </PcfContextProvider>, this._container)
    }
}
```

```tsx
import ReactDOM from 'react-dom'
import { PcfApp, TextField, usePcfContext } from '@talxis/frontend'

//in a real PCF both come from ./generated/ManifestTypes
interface IInputs { value: ComponentFramework.PropertyTypes.StringProperty }
interface IOutputs { value?: string }

const Editor = (props: { text: string | null; onTextChange: (text: string | null) => void }) => <TextField
    context={usePcfContext()}
    parameters={{ value: { raw: props.text } }}
    onNotifyOutputChanged={outputs => props.onTextChange(outputs.value ?? null)} />

export class NoteField implements ComponentFramework.StandardControl<IInputs, IOutputs> {
    private _container!: HTMLDivElement
    private _context!: ComponentFramework.Context<IInputs>
    private _state: ComponentFramework.Dictionary = {}
    private _notifyOutputChanged!: () => void
    private _text: string | null = null

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._container = container
        this._state = state ?? {}
        this._notifyOutputChanged = notifyOutputChanged
    }

    public updateView(context: ComponentFramework.Context<IInputs>): void {
        this._context = context
        ReactDOM.render(<PcfApp context={context} state={this._state}>
            <Editor text={context.parameters.value.raw} onTextChange={this._onTextChange} />
        </PcfApp>, this._container)
    }

    public getOutputs(): IOutputs {
        return { value: this._text ?? undefined }
    }

    public destroy(): void {
        ReactDOM.unmountComponentAtNode(this._container)
        this._context.mode.setControlState(this._state)
    }

    private _onTextChange = (text: string | null): void => {
        this._text = text
        this._notifyOutputChanged()
    }
}
```

- `PcfApp` brings the context, the host's theme, the labels from the PCF's resx, the state store and Fluent's icons. It shows an error message when something inside throws.
- It draws no element. The `className` of `ThemeWrapper` goes on a `ThemeProvider` of `@talxis/frontend` inside it.
- Pass no `context` prop down: read it with `usePcfContext()`. The PCF's own `context` does not fit a field control, because its `formatting` is not the library's.
- Pass `state`, and hand it back in `destroy` after unmounting, or users lose their columns, sorting and page.
- `PcfReactEntry` does all of this for you, also in an iframe: `talxis-frontend-pcf.md`.

In a React app, `<PcfContextProvider userSettings>` with everything in it becomes `<App userSettings>`: the example in `talxis-frontend-upgrade.md`.

## Names

| 1.x | 2.x | Do |
|---|---|---|
| `PcfContextProvider` with `context` | `PcfApp` | At the root of a PCF. Deeper in the tree, for a changed context, `PcfHostContextProvider context` |
| `PcfContextProvider` without `context` | `App` | 2.x still has a `PcfContextProvider`, but it takes only `userSettings` and gives no theme or labels |
| `usePcfContext` | `usePcfContext` | Returns `IPcfContext`: the PCF context with the library's `formatting` |
| `IContext` | `IPcfContext` | |
| `useControlTheme(fluentDesignLanguage)` | `useTheme()` | "The theme" |
| `IFluentDesignState.applicationTheme` | `useAppTheme()` | The theme of dialogs and menus |
| `ThemeWrapper` | `ThemeProvider` | From `@talxis/frontend`; takes the theme above when you give none |
| `ControlTheme`, `useControlThemeGenerator` | `createThemeBuilder`, `useThemeBuilder` | "The theme". They give an `ITheme`, not a design state |
| `LocalizationService`, `useControlLabels`, `ILocalizationService`, `ITranslation` | `defineLabels`, `useLabels`, `ILabels` | "Labels" |
| `ITranslations`, `IDefaultTranslations` | `Labels` | One flat map a language |
| `IControl<P, O, T, C>` | `IControl<P, O, C>` | Drop the translations argument; the `translations` prop is gone |
| `IControlController<T, O>` | `IControlController<O>` | No `labels`, no `theme` |
| `useControl(name, props, translations)` | `useControl(name, props)` | "A field control of your own" |
| `useInputBasedControl` | `useInputBasedControl` | No `defaultTranslations` option, no `labels` and `theme` in the result |
| `BaseControls` | `BaseControls` | `GridCellRenderer` is `GridValueRenderer`; `GridColumnHeader`, `Ribbon` and `GridInlineRibbon` are gone |
| `useIsLoading` | none | `useState` with `try`/`finally` |
| `StackRank`, `ErrorHelper`, `getClassNames`, `useContextWithNullCheck`, `useControlSizing`, `useEventEmitter`, `useFocusIn`, `useIsMounted`, `useMouseOver`, `BaseControl` | same names | |
| `IStringProperty`, `IDecimalNumberProperty`, `IWholeNumberProperty`, `IDateTimeProperty`, `ITwoOptionsProperty`, `IOptionSetProperty`, `IMultiSelectOptionSetProperty`, `ILookupProperty`, `IFileProperty`, `IProperty`, `IParameters`, `IOutputs` | same names | |

Classes some projects took from inside the package:

| 1.x import path | 2.x |
|---|---|
| `…/dist/utils/adapters/pcf-context/factory/PcfContextFactory`: `PcfContextFactory.createContext({ userSettings })` | `createPcfContext({ userSettings })`, outside React |
| the same with `baseContext` | `PcfHostContextProvider context`, in React |
| `…/dist/utils/adapters/xrm`: `XrmFactory.createXrm({ userSettings })` | `installXrm(userSettings)`: the page's `window.Xrm`, else a stand-in |

## The theme

A component asks for the theme it stands in; nothing derives one from the context.

```tsx 1.x
const Card = (props: { context: ComponentFramework.Context<any> }) => {
    const theme = useControlTheme(props.context.fluentDesignLanguage)
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <ThemeProvider theme={theme} className={styles.root}>…</ThemeProvider>
}
```

```tsx
import * as React from 'react'
import { type ITheme, mergeStyleSets } from '@fluentui/react'
import { ThemeProvider, useTheme } from '@talxis/frontend'

const getCardStyles = (theme: ITheme) => mergeStyleSets({
    root: { padding: 16, border: `1px solid ${theme.semanticColors.bodyDivider}` },
})

export const Card = (props: { children?: React.ReactNode }) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getCardStyles(theme), [theme])
    return <ThemeProvider className={styles.root}>{props.children}</ThemeProvider>
}
```

Fluent's own `useTheme` gives the same theme under `App` or `PcfApp`.

**Brand colours.** `ControlTheme.GenerateFluentDesignLanguage(primary, background, text)` and Fluent's `loadTheme(…)` become the app's theme:

```tsx
const appTheme = createThemeBuilder({ colors: { primary: '#742774', background: '#ffffff', text: '#242424' } }).getTheme()

const Root = (props: { children: React.ReactNode }) => <App appTheme={appTheme}>{props.children}</App>
```

**One control in other colours.** 1.x put a changed `fluentDesignLanguage` on the context; 2.x ignores that. Wrap the control:

```tsx 1.x
const fdl = useControlThemeGenerator(base.palette.themePrimary, base.semanticColors.bodyBackground, base.semanticColors.bodyText,
    { v8FluentOverrides: { semanticColors: { inputFocusBorderAlt: base.palette.themePrimary } } })
return <TextField context={{ ...props.context, fluentDesignLanguage: fdl }} parameters={parameters} />
```

```tsx
const FocusedField = (props: { parameters: ITextFieldParameters }) => {
    const context = usePcfContext()
    const theme = useThemeBuilder({ theme: useTheme() }, { edit: {
        key: 'focus-primary',
        edit: theme => { theme.semanticColors.inputFocusBorderAlt = theme.palette.themePrimary },
    } })
    return <ThemeProvider theme={theme} applyTo='none'><TextField context={context} parameters={props.parameters} /></ThemeProvider>
}
```

The edit is remembered by its `key`: name every value it reads in the key. New colours instead of an edit: `useThemeBuilder({ colors: { primary, background, text } })`.

**From a design language, outside React:** `ControlTheme.GetV8ThemeFromFluentDesignLanguage(fdl)` becomes `createThemeBuilder({ fluentDesignLanguage: fdl }).getTheme()`, for a React app also a way to follow a Fluent v9 theme (`{ tokenTheme, isDarkTheme }`). More about themes: `talxis-frontend-theming.md`.

## Labels

A text is a label with one flat key, `'<control>.<text>'`. A set of labels is one language; the language follows from the set you provide, not from the user's language id.

```tsx 1.x
const labels = new LocalizationService({ title: 'Colour', selected: 'Selected: {{ count }}' })
labels.getLocalizedString('selected', { count: '2' })

<TwoOptions context={context} parameters={parameters} translations={{ yes: { 1033: 'Yes', 1029: 'Ano' } }} />
```

```tsx
import { App, CZECH_LABELS, defineLabels, translateLabels, useLabels } from '@talxis/frontend'

const PICKER_LABELS = defineLabels({
    'colorPicker.title': 'Colour',
    'colorPicker.selected': 'Selected: {{ count }}',
})
const PICKER_CZECH_LABELS = translateLabels(PICKER_LABELS, {
    'colorPicker.title': 'Barva',
    'colorPicker.selected': 'Vybráno: {{ count }}',
})

const Selected = (props: { count: number }) => {
    const labels = useLabels(PICKER_LABELS)
    return <span>{labels.get('colorPicker.selected', { count: props.count })}</span>
}

//the library's Czech, your Czech, then the texts you word differently
const LABELS = { ...CZECH_LABELS, ...PICKER_CZECH_LABELS, 'twoOptions.yes': 'Ano, souhlasím' }

export const Root = () => <App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }} labels={{ labels: LABELS }}>
    <Selected count={2} />
</App>
```

- `CZECH_LABELS`, `POLISH_LABELS`, `HUNGARIAN_LABELS` and `SWEDISH_LABELS` translate every control. English needs none.
- The `labels` prop of the 1.x form, checklist and task grid is a label too: `labels={{ save: 'Send' }}` is `'form.save'`. The keys: `talxis-frontend-label-keys.md`.
- For one part of the app only: `<LabelsProvider labels={{ … }}>` around it.
- Under `PcfApp`, a key that the PCF's `strings/<Name>.<lcid>.resx` has wins by itself, so a PCF is translated by its resx. Rename the resx keys to the new ones. For the library's own languages, wrap the content in `<LabelsProvider labels={CZECH_LABELS}>`.
- The names of days and months come from the culture, not from labels.

More: `talxis-frontend-localization.md`.

## Change the formatting or another part of the context

1.x code often spreads the context to change one method. `{ ...context.formatting, … }` compiles in 2.x, but loses the methods that are not named, because `formatting` is a class instance. Keep it as the prototype:

```tsx
import * as React from 'react'
import { PcfHostContextProvider, usePcfContext } from '@talxis/frontend'

/** Everything inside shows whole amounts without decimals. */
export const WholeAmounts = (props: { children: React.ReactNode }) => {
    const context = usePcfContext()
    const changedContext = React.useMemo(() => ({
        ...context,
        formatting: Object.assign(Object.create(context.formatting), {
            formatCurrency: (value: number, precision?: number, symbol?: string) =>
                context.formatting.formatCurrency(value, Number.isInteger(value) ? 0 : precision, symbol),
        }),
    }), [context])
    return <PcfHostContextProvider context={changedContext}>{props.children}</PcfHostContextProvider>
}
```

The same goes for `navigation`, `utils` and `webAPI`. Without a provider, hand the changed context to one field control as its `context`.

## Field controls

The nine controls keep their names, `parameters` and outputs, and so do all their types (`IDecimal`, `IDecimalParameters`, `IDecimalOutputs`, …). They need `App` or `PcfApp` above them. Give them `usePcfContext()` as `context`. What differs:

| Control | Do |
|---|---|
| All | `translations` is gone: use labels such as `'lookup.placeholder'`, `'twoOptions.yes'`, `'dateTime.goToToday'` |
| `Lookup` | Prop `onGetOnCreateFormParameters` is `getOnCreateFormParameters` |
| `useLookup` | Returns `[value, entities, records, selectEntity, getSearchResults, theme]`, without `labels` |
| `useDateTime` | Returns `[isDateTime, theme, date, patterns]`, without `labels` |
| `Duration` | The unit words are the labels `duration.minuteWords`, `duration.hourWords`, `duration.dayWords`, each a comma list |
| `NestedControlRenderer` | `ControlName: 'GridCellRenderer'` is gone. In `onOverrideControlProps`, `IControl` has three type arguments |

```tsx 1.x
<Lookup context={props.context} parameters={parameters} onGetOnCreateFormParameters={getCreateParameters}
    translations={{ placeholder: { 1033: 'Find a tag', 1029: 'Najít štítek' } }} onNotifyOutputChanged={onChange} />
```

```tsx
const TagField = (props: Pick<ILookup, 'parameters' | 'onNotifyOutputChanged' | 'getOnCreateFormParameters'>) => {
    const context = usePcfContext()
    return <LabelsProvider labels={{ 'lookup.placeholder': 'Find a tag' }}>
        <Lookup context={context} {...props} />
    </LabelsProvider>
}
```

## A field control of your own

`useControl` gives the sizing, the class name and the output callback. Theme and labels have their own hooks.

```tsx 1.x
const { labels, theme, onNotifyOutputChanged } = useControl('ColorField', props, { invalid: { 1033: 'Not a colour', 1029: 'Neplatná barva' } })
```

```tsx
import { TextField as FluentTextField } from '@fluentui/react'
import { defineLabels, type IControl, type IInputParameters, type IOutputs, type IStringProperty, useInputBasedControl, useLabels } from '@talxis/frontend'

const COLOR_FIELD_LABELS = defineLabels({ 'colorField.invalid': 'Not a colour' })

interface IColorFieldParameters extends IInputParameters { value: IStringProperty }
interface IColorFieldOutputs extends IOutputs { value?: string }

export const ColorField = (props: IControl<IColorFieldParameters, IColorFieldOutputs, any>) => {
    const labels = useLabels(COLOR_FIELD_LABELS)
    const { value, setValue, className, onNotifyOutputChanged } = useInputBasedControl<string | null, IColorFieldParameters, IColorFieldOutputs>('ColorField', props)
    return <FluentTextField
        className={className}
        value={value ?? ''}
        errorMessage={value && !CSS.supports('color', value) ? labels.get('colorField.invalid') : undefined}
        onChange={(_event, text) => setValue(text ?? null)}
        onBlur={() => onNotifyOutputChanged({ value: value ?? undefined })} />
}
```

## What changes without a type error

| Change | Applies when | Do |
|---|---|---|
| Fields, grids and maps used to show Czech or English by the user's language id. Now English, unless labels are given | Always | "Labels" |
| The primary colour comes from the host's `colorBrandBackground`, not `colorCompoundBrandForeground1`, so it can shift a little | A PCF | Look at it |
| Without a host theme the colours are Fluent's blue on white, whatever `loadTheme` set | A React app with brand colours | `App appTheme` |
| A changed `fluentDesignLanguage` on `context` colours nothing | One control in its own colours | `ThemeProvider theme` around it |
| `DateTime` with `attributes: { Behavior: 3 }` (a time that is the same everywhere) used to show and return the date's UTC parts. Now it shows and returns local time, whatever `Behavior` says | Time-zone independent columns | Convert at your edges: `fromServerDate(text, 3)` in, `toServerDate(date, { behavior: 3, dateOnly: false })` out. Drop shifts you made by hand |
| In `cs-CZ` the week starts on Monday and long dates have Czech month names | Czech users | Nothing, or drop your own fix |
| `MultiSelectOptionSet` returns the values in the order of the options, not of the clicks | Code that reads the order | Do not rely on it |
| A field that is unmounted writes only what the user typed since the last value | Fields closed without leaving them | Nothing |
| `Duration` offers the lengths of a working day when `HoursPerDay` is 8 and `DurationOptions` is left out | A duration field with `HoursPerDay` | Give `DurationOptions` |
