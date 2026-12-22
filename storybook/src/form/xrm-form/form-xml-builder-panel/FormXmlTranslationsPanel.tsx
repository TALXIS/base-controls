import { MessageBar, MessageBarType, SearchBox, Stack, TextField, mergeStyleSets } from "@fluentui/react"
import { serializeFormXml } from "@talxis/client-metadata"
import { useMemo, useState } from "react"
import { DEFAULT_LANGUAGE_CODE } from "../constants"
import {
    getColumns,
    getFieldEntries,
    getLabel,
    getSectionsFromColumn,
    getTabs,
    setLabelForLanguage,
    updateFieldInFormXml,
    updateSectionInFormXml,
    updateTabInFormXml,
} from "../formXmlHelpers"
import type { IFormXmlTranslationsPanelProps, TTranslationEntry } from "./FormXmlBuilderPanel.types"

const styles = mergeStyleSets({
    root: {
        display: "flex",
        flexDirection: "column",
        gap: 16,
        minHeight: 520,
    },
    controls: {
        display: "flex",
        flexDirection: "column",
        gap: 12,
    },
    list: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(min(280px, 100%), 1fr))",
        gap: 16,
    },
    emptyState: {
        padding: 24,
        border: "1px dashed rgba(128, 128, 128, 0.5)",
        borderRadius: 8,
        textAlign: "center",
    },
})

export const FormXmlTranslationsPanel = (props: IFormXmlTranslationsPanelProps) => {
    const { builderError, onFormXmlTextChange, parsedFormXml, selectedLanguageCode } = props
    const [searchTerm, setSearchTerm] = useState("")
    const [draftValues, setDraftValues] = useState<Record<string, string>>({})

    const entries = useMemo<TTranslationEntry[]>(() => {
        return getTabs(parsedFormXml).flatMap((tab, tabIndex) => {
            const tabLabel = getLabel(tab.labels, DEFAULT_LANGUAGE_CODE) || tab.name || `Tab ${tabIndex + 1}`
            const tabEntry: TTranslationEntry = {
                key: `tab:${tabIndex}`,
                kind: "tab",
                location: "Tab",
                defaultLabel: tabLabel,
                tabIndex,
                tab,
            }

            const sectionEntries = getColumns(tab).flatMap((column, columnIndex) =>
                getSectionsFromColumn(column).map((section, sectionIndex) => ({
                    key: `section:${tabIndex}:${columnIndex}:${sectionIndex}`,
                    kind: "section" as const,
                    location: `Section in ${tabLabel}`,
                    defaultLabel: getLabel(section.labels, DEFAULT_LANGUAGE_CODE) || section.name || `Section ${sectionIndex + 1}`,
                    tabIndex,
                    columnIndex,
                    sectionIndex,
                    section,
                }))
            )

            const fieldEntries = getFieldEntries(tab).map((entry) => ({
                key: `field:${tabIndex}:${entry.columnIndex}:${entry.sectionIndex}:${entry.rowIndex}:${entry.cellIndex}`,
                kind: "field" as const,
                location: `Field in ${tabLabel}`,
                defaultLabel:
                    getLabel(entry.cell.labels, DEFAULT_LANGUAGE_CODE)
                    || getLabel(entry.cell.control?.labels, DEFAULT_LANGUAGE_CODE)
                    || entry.cell.control?.datafieldname
                    || "Field",
                tabIndex,
                columnIndex: entry.columnIndex,
                sectionIndex: entry.sectionIndex,
                rowIndex: entry.rowIndex,
                cellIndex: entry.cellIndex,
                cell: entry.cell,
            }))

            return [tabEntry, ...sectionEntries, ...fieldEntries]
        })
    }, [parsedFormXml])

    const filteredEntries = useMemo(() => {
        const normalizedSearch = searchTerm.trim().toLowerCase()

        return entries.filter((entry) => {
            if (!normalizedSearch) {
                return true
            }

            const translatedValue = (
                entry.kind === "tab"
                    ? getLabel(entry.tab.labels, selectedLanguageCode)
                    : entry.kind === "section"
                        ? getLabel(entry.section.labels, selectedLanguageCode)
                        : getLabel(entry.cell.labels, selectedLanguageCode) || getLabel(entry.cell.control?.labels, selectedLanguageCode)
            ).toLowerCase()

            return [entry.location, entry.defaultLabel, translatedValue].some((value) => value.toLowerCase().includes(normalizedSearch))
        })
    }, [entries, searchTerm, selectedLanguageCode])

    const applyUpdate = (entry: TTranslationEntry, value: string) => {
        if (!parsedFormXml) {
            return
        }

        const nextXml = serializeFormXml(
            entry.kind === "tab"
                ? updateTabInFormXml(parsedFormXml, entry.tabIndex, (tab) => ({
                      ...tab,
                      labels: setLabelForLanguage(tab.labels, value, selectedLanguageCode),
                  }))
                : entry.kind === "section"
                    ? updateSectionInFormXml(parsedFormXml, entry.tabIndex, entry.columnIndex, entry.sectionIndex, (section) => ({
                          ...section,
                          labels: setLabelForLanguage(section.labels, value, selectedLanguageCode),
                      }))
                    : updateFieldInFormXml(
                          parsedFormXml,
                          entry.tabIndex,
                          entry.columnIndex,
                          entry.sectionIndex,
                          entry.rowIndex,
                          entry.cellIndex,
                          (cell) => ({
                              ...cell,
                              labels: setLabelForLanguage(cell.labels, value, selectedLanguageCode),
                          })
                      )
        )

        onFormXmlTextChange(nextXml)
    }

    const getEntryValue = (entry: TTranslationEntry) => {
        const draftKey = `${selectedLanguageCode}:${entry.key}`
        if (draftKey in draftValues) {
            return draftValues[draftKey]
        }

        return entry.kind === "tab"
            ? getLabel(entry.tab.labels, selectedLanguageCode)
            : entry.kind === "section"
                ? getLabel(entry.section.labels, selectedLanguageCode)
                : getLabel(entry.cell.labels, selectedLanguageCode) || getLabel(entry.cell.control?.labels, selectedLanguageCode)
    }

    return (
        <Stack className={styles.root}>
            <div className={styles.controls}>
                <SearchBox
                    ariaLabel={`Search labels for language ${selectedLanguageCode}`}
                    placeholder="Search labels"
                    value={searchTerm}
                    onChange={(_event, nextValue) => setSearchTerm(nextValue ?? "")}
                />
            </div>

            {builderError && (
                <MessageBar messageBarType={MessageBarType.error}>
                    Fix the FormXml first: it cannot be read.
                </MessageBar>
            )}

            {!builderError && filteredEntries.length === 0 && (
                <div className={styles.emptyState}>No labels matched the current filter.</div>
            )}

            {!builderError && filteredEntries.length > 0 && (
                <div className={styles.list}>
                    {filteredEntries.map((entry) => {
                        const translatedValue = getEntryValue(entry)
                        const draftKey = `${selectedLanguageCode}:${entry.key}`

                        return (
                            <div key={entry.key}>
                                <TextField
                                    label={entry.kind === "field" ? entry.defaultLabel : `${entry.defaultLabel} (${entry.kind})`}
                                    value={translatedValue}
                                    onChange={(_event, nextValue) => {
                                        setDraftValues((current) => ({
                                            ...current,
                                            [draftKey]: nextValue ?? "",
                                        }))
                                    }}
                                    onBlur={() => {
                                        applyUpdate(entry, translatedValue)
                                        setDraftValues((current) => {
                                            const nextDrafts = { ...current }
                                            delete nextDrafts[draftKey]
                                            return nextDrafts
                                        })
                                    }}
                                />
                            </div>
                        )
                    })}
                </div>
            )}
        </Stack>
    )
}
