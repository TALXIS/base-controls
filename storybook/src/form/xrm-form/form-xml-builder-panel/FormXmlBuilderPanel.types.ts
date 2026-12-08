import type { IXrmFormLoadResult } from "@talxis/base-controls"
import type { FormXml, FormXmlCell, FormXmlSection, FormXmlTab } from "@talxis/client-metadata"
import type { IColumn } from "@talxis/base-controls/data"

export interface IFormXmlBuilderPanelProps {
    formXmlText: string
    parsedFormXml: FormXml | null
    builderError: string | null
    onFormXmlTextChange: (value: string) => void
    selectedLanguageCode: number
    onLoad: () => Promise<IXrmFormLoadResult>
    columns: IColumn[]
    onUndoStackChange?: (count: number, undo: (() => void) | null) => void
}

export type TSelection =
    | { type: "tab"; tabIndex: number }
    | { type: "column"; tabIndex: number; columnIndex: number }
    | { type: "section"; tabIndex: number; columnIndex: number; sectionIndex: number }
    | { type: "field"; tabIndex: number; columnIndex: number; sectionIndex: number; rowIndex: number; cellIndex: number }

export type TInlineEditTarget =
    | { type: "tab"; tabIndex: number }
    | { type: "section"; tabIndex: number; columnIndex: number; sectionIndex: number }
    | { type: "field"; tabIndex: number; columnIndex: number; sectionIndex: number; rowIndex: number; cellIndex: number }

export type TInlineEdit = (TInlineEditTarget & { element: HTMLElement }) | null

export interface ISectionLabelWidthDialogState {
    tabIndex: number
    columnIndex: number
    sectionIndex: number
    value: string
    error: string | null
}

export interface IFieldSpanDialogState {
    tabIndex: number
    columnIndex: number
    sectionIndex: number
    rowIndex: number
    cellIndex: number
    property: "rowspan" | "colspan"
    value: string
    error: string | null
}

export interface ISectionColumnsDialogState {
    tabIndex: number
    columnIndex: number
    sectionIndex: number
    value: string
    error: string | null
}

export interface IContextMenuState {
    target: { x: number; y: number }
    selection: TSelection
}

export interface IFieldPickerMenuState {
    target: { x: number; y: number }
    selection: Extract<TSelection, { type: "section" }>
}

export interface IContextMenuAnchorState {
    target: { x: number; y: number }
    selection: TSelection
}

export interface ICanvasRect {
    top: number
    left: number
    width: number
    height: number
}

export interface ICanvasAnchors {
    tabs: Record<string, ICanvasRect>
    columns: Record<string, ICanvasRect>
    sections: Record<string, ICanvasRect>
    fields: Record<string, ICanvasRect>
}

export interface IFormXmlTranslationsPanelProps {
    formXmlText: string
    parsedFormXml: FormXml | null
    builderError: string | null
    onFormXmlTextChange: (value: string) => void
    selectedLanguageCode: number
}

export interface ITranslationEntryBase {
    key: string
    kind: "tab" | "section" | "field"
    location: string
    defaultLabel: string
}

export interface ITranslationTabEntry extends ITranslationEntryBase {
    kind: "tab"
    tabIndex: number
    tab: FormXmlTab
}

export interface ITranslationSectionEntry extends ITranslationEntryBase {
    kind: "section"
    tabIndex: number
    columnIndex: number
    sectionIndex: number
    section: FormXmlSection
}

export interface ITranslationFieldEntry extends ITranslationEntryBase {
    kind: "field"
    tabIndex: number
    columnIndex: number
    sectionIndex: number
    rowIndex: number
    cellIndex: number
    cell: FormXmlCell
}

export type TTranslationEntry = ITranslationTabEntry | ITranslationSectionEntry | ITranslationFieldEntry
