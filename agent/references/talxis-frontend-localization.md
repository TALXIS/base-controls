# Languages and texts

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers showing the controls in another language, rewording them, and texts for components of your own.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

Every text a control shows is a **label**: a key such as `quickFind.searchPlaceholder` with an English default. Read this to translate or reword them. All keys with their English texts are in `talxis-frontend-label-keys.md`; the format of dates, numbers and money is not a text and follows the culture (`talxis-frontend-app.md`).

## An app in Czech

```tsx
import ReactDOM from 'react-dom'
import { App, createSortingModule, CZECH_LABELS, DatasetControl, defineLabels, Grid, translateLabels, useLabels } from '@talxis/frontend'
import { DataTypes, DateTimeBehavior, MemoryDataProvider } from '@talxis/frontend/data'

//the texts of a component of your own, English first
const DEALS_LABELS = defineLabels({
    'deals.name': 'Deal',
    'deals.value': 'Value',
    'deals.closeDate': 'Closes',
    'deals.hint': 'Values are in {{ currency }}.',
})

const DEALS_LABELS_CS = translateLabels(DEALS_LABELS, {
    'deals.name': 'Obchod',
    'deals.value': 'Hodnota',
    'deals.closeDate': 'Uzavření',
    'deals.hint': 'Hodnoty jsou v {{ currency }}.',
})

//outside the component: a new object draws every text again
const LABELS = {
    ...CZECH_LABELS,
    ...DEALS_LABELS_CS,
    'quickFind.searchPlaceholder': 'Hledat obchod...',
}

const Deals = () => {
    const labels = useLabels(DEALS_LABELS)
    const onLoad = async () => ({
        provider: new MemoryDataProvider({
            dataSource: [{ dealid: 'd1', name: 'Contoso', value: 48000, closedate: '2026-03-15' }],
            metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal', QuickFindColumns: ['name'] },
            columns: [
                { name: 'name', displayName: labels.get('deals.name'), dataType: DataTypes.SingleLineText },
                { name: 'value', displayName: labels.get('deals.value'), dataType: DataTypes.Currency },
                { name: 'closedate', displayName: labels.get('deals.closeDate'), dataType: DataTypes.DateAndTimeDateOnly, metadata: { Behavior: DateTimeBehavior.DateOnly } },
            ],
        }),
    })
    return <>
        <DatasetControl.Root onLoad={onLoad} height='300px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body><Grid.ClientSide modules={GRID_MODULES} /></DatasetControl.Body>
        </DatasetControl.Root>
        <p>{labels.get('deals.hint', { currency: 'Kč' })}</p>
    </>
}

const GRID_MODULES = [createSortingModule()]
const USER_SETTINGS = { lcid: 1029, formatInfoCultureName: 'cs-CZ' }

ReactDOM.render(<App userSettings={USER_SETTINGS} labels={{ labels: LABELS }}><Deals /></App>, document.getElementById('root'))
```

An app in Czech needs three things, and each does only its own part:

| What | Translates |
|---|---|
| `labels` of `App` | The texts of the controls and of your own label sets |
| `userSettings` of `App` | How dates, numbers and money are written |
| Your own data | Names of columns, views, option sets and form sections: `displayName`, `name`, `Label`, `label` |

| Ready translations | Language | `lcid` |
|---|---|---|
| none needed | English | 1033 |
| `CZECH_LABELS` | Czech | 1029 |
| `POLISH_LABELS` | Polish | 1045 |
| `HUNGARIAN_LABELS` | Hungarian | 1038 |
| `SWEDISH_LABELS` | Swedish | 1053 |

Each covers every control. In a PCF the texts can also stand in its `resx` files, by the same keys, and the host decides the culture (`talxis-frontend-pcf.md`).

## Reword a few texts

Hand `App` only the keys you change; the rest keep their text. Look a key up in `talxis-frontend-label-keys.md` by its English text, and keep every `{{ placeholder }}`. For one control only, put a `LabelsProvider` around it: it lays its texts over those of `App`.

```tsx
const WORDING = {
    'grid.noRecordsFound': 'No deals yet.',
    'pageSizeSwitcher.recordTotal': 'out of {{ total }}',
}
const ARCHIVE_WORDING = { 'grid.noRecordsFound': 'The archive is empty.' }

const Page = (props: { deals: React.ReactNode; archive: React.ReactNode }) => <App labels={{ labels: WORDING }}>
    {props.deals}
    <LabelsProvider labels={ARCHIVE_WORDING}>{props.archive}</LabelsProvider>
</App>
```

## Write texts for a component of your own

A part you reuse, or an app in more than one language, keeps its texts in a label set. An app in one language that is never reused can write them straight into the JSX.

```tsx
//labels/en.ts
export const INVOICE_LABELS = defineLabels({
    'invoice.title': 'Invoice {{ number }}',
    'invoice.lines': '{{ count }} {% if count == 1 %}line{% else %}lines{% endif %}',
})

//labels/cs.ts
export const INVOICE_LABELS_CS = translateLabels(INVOICE_LABELS, {
    'invoice.title': 'Faktura {{ number }}',
    'invoice.lines': 'Počet řádků: {{ count }}',
})

//Invoice.tsx
export const Invoice = (props: { number: string; lines: string[] }) => {
    const labels = useLabels(INVOICE_LABELS)
    return <Card.Root>
        <Card.Header><Card.Title>{labels.get('invoice.title', { number: props.number })}</Card.Title></Card.Header>
        <Card.Body>{labels.get('invoice.lines', { count: props.lines.length })}</Card.Body>
    </Card.Root>
}
```

- Start every key with the component's name. Two sets with the same key and another text throw `The label '…' is defined twice.`
- Texts are Liquid templates. A text with a placeholder needs its variables in `get`; the compiler checks their names.
- Spread the translation into the `labels` of `App`, as the first example does. `translateLabels` only checks the keys.
- In a runtime of your own take `useLabelsService()` above the host, hand it over and call `service.getLabels(INVOICE_LABELS)`.

## Translate the controls into another language

Translate **every** key, set by set; what you leave out stays English. Write one `translateLabels` per set, so that the compiler finds a wrong key, and spread them into one map. `talxis-frontend-label-keys.md` lists the sets with their keys.

```ts
export const GERMAN_LABELS = {
    ...translateLabels(QUICK_FIND_LABELS, { 'quickFind.searchPlaceholder': '{{ collection }} durchsuchen...' }),
    ...translateLabels(GRID_LABELS, { 'grid.noRecordsFound': 'Keine Datensätze gefunden.' }),
}

//what is still missing, for a test
export const getMissingKeys = (labels: Labels): string[] => BASE_CONTROLS_LABEL_SETS.flatMap(set => Object.keys(set.defaults)).filter(key => !(key in labels))
```

**The messages of the built-in checks are not labels.** "Value is required.", "Invalid number format." and the providers' own load errors exist in English and Czech only, and an app with any other `lcid` shows them in **Czech**. Give a column your own message with a validation expression (`talxis-frontend-records.md`).

## Let the user switch the language

```tsx
const LANGUAGES = {
    en: { labels: {}, userSettings: { lcid: 1033, formatInfoCultureName: 'en-US' } },
    cs: { labels: CZECH_LABELS, userSettings: { lcid: 1029, formatInfoCultureName: 'cs-CZ' } },
}

const LocalizedApp = (props: { children: React.ReactNode }) => {
    const [language, setLanguage] = React.useState<keyof typeof LANGUAGES>('en')
    return <App userSettings={LANGUAGES[language].userSettings} labels={LANGUAGES[language]}>
        <DefaultButton text={language === 'en' ? 'Čeština' : 'English'} onClick={() => setLanguage(language === 'en' ? 'cs' : 'en')} />
        <React.Fragment key={language}>{props.children}</React.Fragment>
    </App>
}
```

The `key` mounts the controls again: a drawn grid keeps the texts and formats of its cells and headers. A provider keeps the culture the page started with, so pass it `formatting: usePcfContext().formatting`. Unsaved edits are lost with it, so save them first. The messages of the built-in checks keep the language they first showed in until the page is loaded again.

To show one part of a page in another language, wrap it in a `LabelsProvider` with the labels and a `PcfContextProvider` with the `userSettings`. That context is a stand-in of its own: in a PCF, dialogs and navigation inside it no longer reach the host.

## Reference

| Name | Does |
|---|---|
| `App`'s `labels` | `{ labels }` laid over the English texts, or `{ service }`, a `LabelsService` used as it is |
| `LabelsProvider` | The same two props, for a part of the app. `labels` go over those above, `service` replaces them |
| `defineLabels(texts)`, `translateLabels(set, texts)` | Declares a set; checks a translation of it |
| `useLabels(set)` | `get(key, variables?)` in the language around the component |
| `useLabelsService()`, `new LabelsService(labels)` | The texts outside React: `getLabels(set)`, `merge(labels)` |
| `QUICK_FIND_LABELS`, `GRID_LABELS`, … | The library's sets; the texts are in `set.defaults` |
| `BASE_CONTROLS_LABEL_SETS` | All of them |

## Pitfalls

- **`{{ name }}` shows as it is.** The text was read without variables: pass them to `get`.
- **`labels={{ labels: { … } }}` written in the JSX** makes new labels on every draw and draws every text again. Keep the map outside the component.
- **Not every set has a public constant for each language.** Take the whole `POLISH_LABELS`, `HUNGARIAN_LABELS` or `SWEDISH_LABELS`.
