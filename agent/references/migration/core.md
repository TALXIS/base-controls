# Core: PCF context, theme, labels, utilities

- One root per tree: a PCF renders `PcfApp context state` (context + state store + host theme + app theme + resx labels + icons); a React app renders `App`. `PcfContextProvider` + `ThemeWrapper`/`useControlTheme` + `initializeIcons()` collapse into it. 2.x `PcfContextProvider` takes no `context`: it builds a stand-in from `userSettings`.
- Theme is ambient, not derived per component from `context.fluentDesignLanguage`: `useTheme()` reads the nearest theme (under `PcfApp`, the host's), `useAppTheme()` the theme menus and dialogs draw in. `ControlTheme`/`useControlThemeGenerator` → the theme builder (`createThemeBuilder`, `useThemeBuilder`).
- Strings are labels: flat prefixed keys (`'lookup.placeholder'`) declared with `defineLabels`, read with `useLabels(SET).get(key, vars)`, overridden with `LabelsProvider`/`App labels`. Per-LCID `translations` props, `useControlLabels` and `LocalizationService` are gone. Nothing switches language by LCID on its own: pass `CZECH_LABELS` etc. or put the keys in the PCF's resx.
- Controls take `IPcfContext` (`ComponentFramework.Context` + `formatting: IFormatting`), which a raw PCF context does not satisfy: get it from `usePcfContext()` under `PcfApp`.

| 1.x | 2.x | Do |
|---|---|---|
| `useControlTheme(fdl)` | `useTheme()` | see Recipe 2; outside `PcfApp` see Recipe 3 |
| `PcfContextProvider` (`context`) | `PcfApp` | in a PCF: see Recipe 1. Without `context` (React app): `App userSettings`, Recipe 4 |
| `usePcfContext` | `usePcfContext` | same; returns `IPcfContext`; throws without `PcfApp`/`App` above |
| `StackRank` | `StackRank` | same |
| `BaseControls` | `BaseControls` | same, except `GridCellRenderer` → `GridValueRenderer`; `GridColumnHeader`, `Ribbon`, `GridInlineRibbon` removed |
| `ILookupProperty` | `ILookupProperty` | same |
| `ThemeWrapper` | — | removed: `PcfApp` + `ThemeProvider className`, see Recipe 1 |
| `VirtualDatasetAdapter` | `PcfVirtualDatasetEntry` | see Recipe 6 |
| `ControlTheme` | `createThemeBuilder` | `GetV8ThemeFromFluentDesignLanguage(fdl)` → Recipe 3; `GenerateFluentDesignLanguage(p, b, t)` → `createThemeBuilder({ colors: { primary, background, text } }).getTheme()` (an `ITheme`, not a design state) |
| `ErrorHelper` | `ErrorHelper` | same |
| `IFluentDesignState` | `IThemeBuilderFluentDesignState` | `v8FluentOverrides` kept; `applicationTheme` → `useAppTheme()` |
| `useControlThemeGenerator` | `useThemeBuilder` | returns an `ITheme`; wrap the control in `ThemeProvider`, see `fields.md` Recipe 2 |
| `useIsLoading` | — | removed: inline `useState` + `try/finally` |
| `BaseControl` | `BaseControl` | same, union follows `BaseControls` |
| `DatasetAdapter` | `PcfBoundDatasetEntry` + `createPcfBoundDatasetFrame` + `getPcfBoundDatasetGridParameters` | see Recipe 6 |
| `IContext` | `IPcfContext` | rename; adds `formatting`; `fluentDesignLanguage` is the plain PCF type |
| `IControl<P, O, T, C>` | `IControl<P, O, C>` | drop the `TTranslations` type argument; `translations` prop removed; `context: IPcfContext` |
| `IControlController<T, O>` | `IControlController<O>` | `labels` and `theme` removed: `useLabels`, `useTheme` |
| `IDateTimeProperty` | `IDateTimeProperty` | same |
| `IDecimalNumberProperty` | `IDecimalNumberProperty` | same |
| `IDefaultTranslations` | — | removed: `defineLabels`, Recipe 5 |
| `IFileProperty` | `IFileProperty` | same |
| `ILocalizationService<T>` | `ILabels<T>` | `getLocalizedString(key, vars)` → `get('prefix.key', vars)` |
| `IMultiSelectOptionSetProperty` | `IMultiSelectOptionSetProperty` | same |
| `IOptionSetProperty` | `IOptionSetProperty` | same |
| `IOutputs` | `IOutputs` | same |
| `IParameters` | `IParameters` | same |
| `IProperty` | `IProperty` | same |
| `IStringProperty` | `IStringProperty` | same |
| `ITranslation<T>` | `ILabels<T>` | `labels.key()` → `labels.get('prefix.key')` |
| `ITranslations<T>` | `Labels` | flat `{ 'prefix.key': 'text' }`, one language per map |
| `ITwoOptionsProperty` | `ITwoOptionsProperty` | same |
| `IWholeNumberProperty` | `IWholeNumberProperty` | same |
| `LocalizationService` | `defineLabels` + `useLabels` (`LabelsService` outside React) | see Recipe 5 |
| `getClassNames` | `getClassNames` | same |
| `useContextWithNullCheck` | `useContextWithNullCheck` | same |
| `useControl(name, props, defaults?)` | `useControl(name, props)` | third argument and `labels`/`theme` results removed |
| `useControlLabels` | `useLabels(SET)` | see Recipe 5 |
| `useControlSizing(mode)` | `useControlSizing(mode, parameters?)` | `height` is `'100%'` when `parameters.FillAvailableSpace` is on; adds `fillsAvailableSpace` |
| `useEventEmitter` | `useEventEmitter` | same; subscribes in a layout effect |
| `useFocusIn` | `useFocusIn` | same |
| `useInputBasedControl` | `useInputBasedControl` | same, minus `labels`/`theme` results and the `defaultTranslations` option |
| `useIsMounted` | `useIsMounted` | same |
| `useMouseOver` | `useMouseOver` | same |

Names some projects took from pre-release 2.x builds (not in 1.x root):

| Pre-release | 2.x | Do |
|---|---|---|
| `PcfContextProvider context={ctx}` | `PcfApp`, or `PcfHostContextProvider context` | `PcfContextProvider` no longer takes `context` |
| `PcfContextFactory.createContext({ baseContext })` | `PcfHostContextProvider context` | in React; `mode`, `factory`, `fluentDesignLanguage` parameters have no equivalent |
| `PcfContextFactory.createContext({ userSettings })` | `createPcfContext({ userSettings, xrm? })` | stand-in context outside React |
| `XrmFactory.createXrm({ userSettings })` | `installXrm(userSettings)` | same behaviour: the page's `window.Xrm`, else a stand-in assigned to it |
| entry `frameProps: { frame, title, height, className }` | `frame: { component, title, height, className }` | on `PcfReactEntry`, `PcfVirtualDatasetEntry`, `PcfBoundDatasetEntry` |
| entry `unavailable: { isUnavailable, components }`, `error: { components }` | `isUnavailable`, `components: { unavailable, error }` | `onRender` stays a top-level option |
| `PcfBoundDatasetEntry` `onGetControlParameters: context => parameters` | `onConfigureControl: context => ({ parameters })` | returns the view's `control` |
| `PcfApp errorComponents` | `PcfApp components={{ error }}` | |
| hand-built `StateProvider` > `AppThemeProvider` > `LabelsProvider` stacks reading resx via `BASE_CONTROLS_LABEL_SETS` | `PcfApp` / `App` | see Recipe 4 |
| `PcfApp`, `PcfHostContextProvider`, `StateProvider`, `StateStore`, `IStateStore`, `IStateDictionary`, `useStateStore`, `useControlStateStore`, `LabelsProvider`, `LabelsService`, `Labels`, `defineLabels`, `CZECH_LABELS`/`POLISH_LABELS`/`HUNGARIAN_LABELS`/`SWEDISH_LABELS`, `BASE_CONTROLS_LABEL_SETS`, `ThemeBuilder`, `createThemeBuilder`, `useThemeBuilder`, `IThemeColors`, `ThemeProvider`, `ThemeContext`, `AppThemeProvider`, `AppThemeContext`, `useTheme`, `useAppTheme`, `initializeAppIcons`, `installXrm`, `createPcfFrame`, `IPcfReactEntryProps`, `PcfReactEntry`, `PcfVirtualDatasetEntry`, `createPcfVirtualDatasetFrame`, `createIsolatedComponent` | same names | exported from the root; `initializeAppIcons()` is redundant under `App`/`PcfApp` |

## Recipe 1: PCF bootstrap (`PcfContextProvider` / `ThemeWrapper` in `updateView`)

```ts
//1.x
public updateView(context: ComponentFramework.Context<IInputs>): void {
    ReactDOM.render(React.createElement(PcfContextProvider, { context, children:
        React.createElement(ThemeWrapper, { fluentDesignLanguage: context.fluentDesignLanguage, className },
            React.createElement(Root, { context })) }), this._container)
}
```
```tsx
//2.x
import { PcfApp, ThemeProvider } from '@talxis/base-controls'

public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
    this._container = container
    this._state = state ?? {}
}
public updateView(context: ComponentFramework.Context<IInputs>): void {
    this._context = context
    //React.createElement(PcfApp, { context, state: this._state }, React.createElement(Root)) in a .ts file
    ReactDOM.render(<PcfApp context={context} state={this._state}><ThemeProvider className={className}><Root /></ThemeProvider></PcfApp>, this._container)
}
public destroy(): void {
    ReactDOM.unmountComponentAtNode(this._container)
    this._context.mode.setControlState(this._state)
}
```
Watch: `Root` reads the context with `usePcfContext()` instead of a `context` prop; drop Fluent `initializeIcons()`. `PcfApp` draws no element, so `ThemeWrapper`'s `className` moves to an inner `ThemeProvider`. For iframe isolation from host CSS use `createPcfFrame` + `PcfReactEntry` (`pcf.md`).

## Recipe 2: `useControlTheme` in a component

```tsx
//1.x
const InfoCard = (props: { context: ComponentFramework.Context<any> }) => {
    const theme = useControlTheme(props.context.fluentDesignLanguage)
    const appTheme = (props.context.fluentDesignLanguage as IFluentDesignState)?.applicationTheme ?? theme
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <ThemeProvider theme={theme} className={styles.root}>…</ThemeProvider>
}
```
```tsx
//2.x
import { ThemeProvider, useAppTheme, usePcfContext, useTheme } from '@talxis/base-controls'

const InfoCard = () => {
    const theme = useTheme()
    const appTheme = useAppTheme()
    const context = usePcfContext()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <ThemeProvider className={styles.root}>…</ThemeProvider>
}
```
Watch: needs `PcfApp` or `App` above (else *Base Controls need an AppThemeProvider above them*). Import `useTheme`/`ThemeProvider` from `@talxis/base-controls`, not Fluent; the base-controls `ThemeProvider` takes the theme above, so drop `theme={theme}`. The primary colour now comes from the host's `colorBrandBackground` (1.x: `colorCompoundBrandForeground1`).

## Recipe 3: host theme outside `PcfApp` (`ControlTheme`, `useControlTheme` drop-in)

```ts
//1.x
this._theme = ControlTheme.GetV8ThemeFromFluentDesignLanguage(context.fluentDesignLanguage)
const theme = useControlTheme(context.fluentDesignLanguage)
```
```ts
//2.x
import { createThemeBuilder } from '@talxis/base-controls'

this._theme = createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme()
const theme = React.useMemo(() => createThemeBuilder(context.fluentDesignLanguage && { fluentDesignLanguage: context.fluentDesignLanguage }).getTheme(), [context.fluentDesignLanguage])
```
Watch: only for code that cannot sit under `PcfApp`; under it, `useTheme()` returns the same theme. Without `fluentDesignLanguage` it builds the default theme (`#0078d4` on white).

## Recipe 4: app root and hand-built provider stacks

```tsx
//1.x (React app) / pre-release 2.x
<PcfContextProvider userSettings={{ lcid, formatInfoCultureName }}>
    <StateProvider store={store}><AppThemeContext.Provider value={theme}>
        <LabelsProvider service={labelsService}>{children}</LabelsProvider>
    </AppThemeContext.Provider></StateProvider>
</PcfContextProvider>
```
```tsx
//2.x
import { App, CZECH_LABELS, LabelsProvider, PcfApp } from '@talxis/base-controls'

<App userSettings={{ lcid, formatInfoCultureName }} appTheme={theme} stateStore={store} labels={{ service: labelsService }}>{children}</App>
//in a PCF: the host's context, state, themes and resx labels
<PcfApp context={context} state={state}><LabelsProvider labels={CZECH_LABELS}>{children}</LabelsProvider></PcfApp>
```
Watch: render `App` once at the root; inner providers only for an area that differs (`setup.md`). Without `App`, `PcfContextProvider` alone leaves controls without an `AppThemeProvider`.

## Recipe 5: labels (`LocalizationService`, `useControlLabels`, `translations`)

```tsx
//1.x
const labels = new LocalizationService({ invalidInput: 'Invalid colour', selected: 'Selected {{ count }}' })
labels.getLocalizedString('selected', { count: '2' })
<TwoOptions context={context} parameters={parameters} translations={{ yes: { 1033: 'Yes', 1029: 'Ano' } }} />
```
```tsx
//2.x
import { defineLabels, LabelsProvider, TwoOptions, useLabels } from '@talxis/base-controls'

//labels/en.ts; translations go in labels/cs.ts with translateLabels
export const PICKER_LABELS = defineLabels({ 'colorPicker.invalidInput': 'Invalid colour', 'colorPicker.selected': 'Selected {{ count }}' })
const labels = useLabels(PICKER_LABELS)
labels.get('colorPicker.selected', { count: 2 })
<LabelsProvider labels={{ 'twoOptions.yes': 'Ano' }}><TwoOptions context={context} parameters={parameters} /></LabelsProvider>
```
Watch: keys are globally unique and prefixed; a key defined twice with different text throws. Language comes from the provider, not the LCID: give `App`/`LabelsProvider` `CZECH_LABELS`, or under `PcfApp` add the keys to `strings/translations.<lcid>.resx` (`localization.md`).

## Recipe 6: `VirtualDatasetAdapter` / `DatasetAdapter`

```ts
//1.x
private _adapter = new VirtualDatasetAdapter() //or new DatasetAdapter()
public init(context, notifyOutputChanged, state, container) { this._adapter.init(context, container, state) }
public updateView(context) { this._adapter.updateView(context, props => ReactDOM.render(React.createElement(DatasetControl, { ...props, onGetControlComponent: p => React.createElement(Grid, p) }), this._container)) }
```
```ts
//2.x
import { createPcfBoundDatasetFrame, IPcfVirtualDatasetEntryInputs, IPcfBoundDatasetEntryInputs, IPcfBoundDatasetGridInputs, PcfVirtualDatasetEntry, PcfVirtualDatasetLayout, PcfDatasetGrid, PcfBoundDatasetEntry, PcfBoundDatasetGrid, PcfBoundDatasetLayout, getPcfBoundDatasetGridParameters } from '@talxis/base-controls'

export class VirtualGrid extends PcfVirtualDatasetEntry<IPcfVirtualDatasetEntryInputs> {
    constructor() { super({ onRender: props => <PcfVirtualDatasetLayout {...props}><PcfDatasetGrid /></PcfVirtualDatasetLayout> }) }
}
const GridFrame = createPcfBoundDatasetFrame('grid', props => <PcfBoundDatasetLayout {...props}><PcfBoundDatasetGrid {...props} /></PcfBoundDatasetLayout>)
export class HostGrid extends PcfBoundDatasetEntry<IPcfBoundDatasetEntryInputs & IPcfBoundDatasetGridInputs> {
    constructor() { super({ frame: { component: GridFrame }, onConfigureControl: context => ({ parameters: { ...getPcfBoundDatasetGridParameters(context.parameters) } }) }) }
}
```
Watch: the manifest changes. Virtual: `Data` + `Columns` → `Views` JSON `[{ id, name, dataSource, columns, parameters }]` plus a `DataProvider` enum (`Memory`, `FetchXml`); a view's `parameters` (`enableViewSwitcher`, `enableQuickFind`, `enableCommandBar`, `enableEditColumns`, `enablePagination`, `enablePageSizeSwitcher`, `enableRecordCount`) pick the parts drawn around it, and all but `enableViewSwitcher` and `enableEditColumns` are on when unset. Dataset: the data-set property `Grid` → `Dataset`; the footer follows the `Enum`s `EnablePagination`, `EnablePageSizeSwitcher`, `EnableRecordCount` (on when unbound). `onInitialize` → the config script (`ClientApiFunctionName`, `setConfig`). Property names and types: `pcf.md`, "Dataset entries: manifest properties".
