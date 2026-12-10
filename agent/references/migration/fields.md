# Fields

- Same nine field controls, same names, same `parameters` and outputs. `context` must be an `IPcfContext`: take it from `usePcfContext()` under `PcfRoot`, not the raw PCF context.
- A field no longer themes itself from `context.fluentDesignLanguage` (overriding it does nothing): it draws in the nearest `ThemeProvider`/`PcfRoot` theme, and its dropdowns and callouts in `useAppTheme()`.
- `translations` props are gone: wording comes from label sets (`LOOKUP_LABELS`, `DATE_TIME_LABELS`, `DURATION_LABELS`, `TWO_OPTIONS_LABELS`, `NESTED_CONTROL_RENDERER_LABELS`) through `LabelsProvider`; day and month names come from the context's culture.

| 1.x | 2.x | Do |
|---|---|---|
| `TextField` | `TextField` | same props; see Recipe 1 |
| `Lookup` | `Lookup` | rename prop `onGetOnCreateFormParameters` → `getOnCreateFormParameters`; `translations` → `LOOKUP_LABELS` keys (`lookup.placeholder`, `lookup.searching`, …) |
| `NestedControlRenderer` | `NestedControlRenderer` | same; `ControlName: 'GridCellRenderer'` removed; `translations` → `NESTED_CONTROL_RENDERER_LABELS` |
| `DateTime` | `DateTime` | same; `translations` → `DATE_TIME_LABELS` (`dateTime.time`, `dateTime.goToToday`, `dateTime.invalidTimeInput`); `days`/`months`/`shortDays`/`shortMonths` removed (from the culture) |
| `Duration` | `Duration` | same; `translations` unit-word arrays → `DURATION_LABELS` comma lists (`duration.minuteWords`, `duration.hourWords`, `duration.dayWords`); with `HoursPerDay` 8 and no `DurationOptions` the presets are `WORKING_DAY_DURATION_OPTIONS` |
| `IDuration` | `IDuration` | same, without `translations` |
| `OptionSet` | `OptionSet` | same |
| `Decimal` | `Decimal` | same |
| `IDateTime` | `IDateTime` | same, without `translations` |
| `IDecimal` | `IDecimal` | same |
| `ILookup` | `ILookup` | same, `getOnCreateFormParameters` rename, without `translations` |
| `ILookupOutputs` | `ILookupOutputs` | same |
| `ILookupParameters` | `ILookupParameters` | same |
| `IMultiSelectOptionSet` | `IMultiSelectOptionSet` | same |
| `IOptionSet` | `IOptionSet` | same |
| `ITextField` | `ITextField` | same |
| `ITwoOptions` | `ITwoOptions` | same, without `translations` |
| `MultiSelectOptionSet` | `MultiSelectOptionSet` | same; outputs the values in option order |
| `TwoOptions` | `TwoOptions` | same; `translations` → `TWO_OPTIONS_LABELS` (`twoOptions.yes`, `twoOptions.no`) |
| `DEFAULT_DURATION_OPTIONS` | `DEFAULT_DURATION_OPTIONS` | same; `WORKING_DAY_DURATION_OPTIONS` added |
| `IBinding` | `IBinding` | same |
| `IControlStates` | `IControlStates` | same |
| `IDateTimeOutputs` | `IDateTimeOutputs` | same |
| `IDateTimeParameters` | `IDateTimeParameters` | same |
| `IDecimalOutputs` | `IDecimalOutputs` | same |
| `IDecimalParameters` | `IDecimalParameters` | same |
| `IDurationOutputs` | `IDurationOutputs` | same |
| `IDurationParameters` | `IDurationParameters` | same |
| `IEntity` | `IEntity` | same |
| `ILayout` | `ILayout` | same |
| `IMetadata` | `IMetadata` | same |
| `IMultiSelectOptionSetOutputs` | `IMultiSelectOptionSetOutputs` | same |
| `IMultiSelectOptionSetParameters` | `IMultiSelectOptionSetParameters` | same |
| `INestedControlRenderer` | `INestedControlRenderer` | same, without `translations` |
| `INestedControlRendererComponentProps` | `INestedControlRendererComponentProps` | same; `onOverrideControlProps` uses the 3-argument `IControl` |
| `INestedControlRendererParameters` | `INestedControlRendererParameters` | same, minus `'GridCellRenderer'` |
| `IOptionSetOutputs` | `IOptionSetOutputs` | same |
| `IOptionSetParameters` | `IOptionSetParameters` | same |
| `ITextFieldOutputs` | `ITextFieldOutputs` | same |
| `ITextFieldParameters` | `ITextFieldParameters` | same |
| `ITwoOptionsOutputs` | `ITwoOptionsOutputs` | same |
| `ITwoOptionsParameters` | `ITwoOptionsParameters` | same |
| `useDateTime` | `useDateTime` | returns `[isDateTime, theme, date, patterns]` (no `labels`) |
| `useLookup` | `useLookup` | returns `[value, entities, records, selectEntity, getSearchResults, theme]` (no `labels`) |

## Recipe 1: a field control inside a PCF

```tsx
//1.x
<Lookup context={props.context} parameters={params} onGetOnCreateFormParameters={getCreateParameters}
    translations={{ placeholder: { 1033: 'Find a tag', 1029: 'Najít štítek' } }} onNotifyOutputChanged={onChange} />
```
```tsx
//2.x, under PcfRoot (core.md Recipe 1)
import { LabelsProvider, Lookup, usePcfContext } from '@talxis/base-controls'

const context = usePcfContext()
<LabelsProvider labels={{ 'lookup.placeholder': 'Find a tag' }}>
    <Lookup context={context} parameters={params} getOnCreateFormParameters={getCreateParameters} onNotifyOutputChanged={onChange} />
</LabelsProvider>
```
Watch: passing the PCF's own `context` is a type error (`formatting` is not `IFormatting`). Same for `NestedControlRenderer` rendered straight from `updateView`: wrap it in `PcfRoot` and pass `usePcfContext()`.

## Recipe 2: a field in its own colours (`useControlThemeGenerator` → `useThemeBuilder`)

```tsx
//1.x
const base = useControlTheme(props.context.fluentDesignLanguage)
const fdl = useControlThemeGenerator(base.palette.themePrimary, base.semanticColors.bodyBackground, base.semanticColors.bodyText,
    { v8FluentOverrides: { semanticColors: { inputFocusBorderAlt: base.palette.themePrimary } } })
return <TextField context={{ ...props.context, fluentDesignLanguage: fdl }} parameters={parameters} />
```
```tsx
//2.x
import { TextField, ThemeProvider, usePcfContext, useTheme, useThemeBuilder } from '@talxis/base-controls'

const context = usePcfContext()
const theme = useThemeBuilder({ theme: useTheme() }, { edit: { key: 'focus-primary', edit: theme => {
    theme.semanticColors.inputFocusBorderAlt = theme.palette.themePrimary
} } })
return <ThemeProvider theme={theme} applyTo='none'><TextField context={context} parameters={parameters} /></ThemeProvider>
```
Watch: the edit is cached by `key`; put every value the edit reads into the key (`` `focus-${isDisabled}` ``). New colours: `useThemeBuilder({ colors: { primary, background, text } })`.
