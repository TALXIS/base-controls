import React from 'react'
import Editor from '@monaco-editor/react'
import { ActionButton, Dropdown, MessageBar, MessageBarType, Pivot, PivotItem, Text, useTheme } from '@fluentui/react'
import { FormXml, parseFormXml } from '@talxis/client-metadata'
import { createMemoryRecord, Form, IXrmFormLoadResult, PcfContextProvider } from '@talxis/frontend'
import { DataTypes, IColumn, IRecord } from '@talxis/frontend/data'
import { PageHeader } from '../../../guides/page-header'
import { ModelBuilderPanel, TEditorMode } from '../../shared/ModelBuilderPanel'
import { createModelColumn, TSupportedModelDataType } from '../../shared/modelDefinition'
import { baseEditorOptions, useMonacoTheme } from '../../shared/monacoEditor'
import { CONTROL_CLASSIDS, DEFAULT_LANGUAGE_CODE, formTranslationLanguageOptions } from '../constants'
import { FormXmlBuilderPanel, FormXmlTranslationsPanel } from '../form-xml-builder-panel'
import { FormXmlEditor } from '../FormXmlEditor'
import { getFieldEntries, getLabel, getTabs } from '../formXmlHelpers'
import { ACCOUNT_COLUMNS, ACCOUNT_DATA, ACCOUNT_FORM_XML, ACCOUNT_METADATA } from './accountForm'
import { createComponentCode } from './createComponentCode'
import { getFormBuilderPageStyles } from './styles'

type TView = 'design' | 'try' | 'columns' | 'data' | 'translations' | 'formxml' | 'code'

const VIEWS: { key: TView, title: string, hint: string }[] = [
    { key: 'design', title: 'Design', hint: 'Drag a field, section or tab to move it. Double-click to rename it, right-click to add or remove.' },
    { key: 'try', title: 'Try it', hint: 'The finished form, ready to fill in and save.' },
    { key: 'columns', title: 'Columns', hint: 'The columns of your table. Add one here, then place it on the form in Design.' },
    { key: 'data', title: 'Data', hint: 'The record the form opens with.' },
    { key: 'translations', title: 'Translations', hint: 'Every label of the form, in the language you pick.' },
    { key: 'formxml', title: 'FormXml', hint: 'Paste a FormXml from Dataverse here, or take this one back. Columns it names are added for you.' },
    { key: 'code', title: 'Code', hint: 'A whole component with your form in it. Paste it into your app.' },
]

const LANGUAGE_VIEWS: TView[] = ['design', 'try', 'translations']

const DATA_TYPES_BY_CLASSID: Record<string, TSupportedModelDataType> = {
    [CONTROL_CLASSIDS.multiline]: DataTypes.Multiple,
    [CONTROL_CLASSIDS.boolean]: DataTypes.TwoOptions,
    [CONTROL_CLASSIDS.optionSet]: DataTypes.OptionSet,
    [CONTROL_CLASSIDS.integer]: DataTypes.WholeNone,
    [CONTROL_CLASSIDS.decimal]: DataTypes.Decimal,
    [CONTROL_CLASSIDS.dateTime]: DataTypes.DateAndTimeDateOnly,
}

/** A pasted FormXml names columns this page has never heard of, and a form cannot draw those. */
const addMissingColumns = (columns: IColumn[], formXml: FormXml): IColumn[] => {
    const names = new Set(columns.map(column => column.name))
    const missing = getTabs(formXml).flatMap(tab => getFieldEntries(tab)).flatMap(({ cell }) => {
        const name = cell.control?.datafieldname
        if (!name || names.has(name)) {
            return []
        }
        names.add(name)
        const dataType = DATA_TYPES_BY_CLASSID[cell.control?.classid?.toUpperCase() ?? ''] ?? DataTypes.SingleLineText
        return [createModelColumn(dataType, { name, displayName: getLabel(cell.labels, DEFAULT_LANGUAGE_CODE) || name })]
    })
    return missing.length > 0 ? [...columns, ...missing] : columns
}

const parse = (formXml: string) => {
    try {
        return { value: parseFormXml(formXml), error: null }
    } catch (error) {
        return { value: null, error: (error as Error).message }
    }
}

const getDirtyValues = (record: IRecord) => Object.fromEntries(
    record.getFields().filter(field => field.isDirty()).map(field => [field.getColumn().name, field.getValue()])
)

/** Lays a form out by hand, tries it and hands over the code that draws it. */
export const FormBuilderPage = () => {
    const theme = useTheme()
    const styles = React.useMemo(() => getFormBuilderPageStyles(theme), [theme])
    const monacoTheme = useMonacoTheme()
    const [view, setView] = React.useState<TView>('design')
    const [formXml, setFormXml] = React.useState(ACCOUNT_FORM_XML)
    const [columns, setColumns] = React.useState(ACCOUNT_COLUMNS)
    const [data, setData] = React.useState(ACCOUNT_DATA)
    const [dataError, setDataError] = React.useState<string>()
    const [language, setLanguage] = React.useState(DEFAULT_LANGUAGE_CODE)
    const [columnsMode, setColumnsMode] = React.useState<TEditorMode>('ui')
    const [undo, setUndo] = React.useState<{ count: number, run: (() => void) | null }>({ count: 0, run: null })
    const [isCopied, setIsCopied] = React.useState(false)

    const parsed = React.useMemo(() => parse(formXml), [formXml])
    const latest = React.useRef({ formXml, columns, data })
    //the form loads in an effect of its own, before any effect of this page
    latest.current = { formXml: parsed.value ? formXml : latest.current.formXml, columns, data }

    const onLoad = React.useCallback(async (): Promise<IXrmFormLoadResult> => ({
        formXml: latest.current.formXml,
        record: createMemoryRecord({
            columns: structuredClone(latest.current.columns),
            data: structuredClone(latest.current.data),
            metadata: ACCOUNT_METADATA,
            save: async record => {
                const values = getDirtyValues(record)
                setData(current => ({ ...current, ...values }))
                return { recordId: record.getRecordId(), success: true, fields: Object.keys(values) }
            },
        }),
    }), [])

    const usedColumns = React.useMemo(() => new Set(getTabs(parsed.value).flatMap(tab => getFieldEntries(tab)
        .map(entry => entry.cell.control?.datafieldname)
        .filter((name): name is string => !!name))), [parsed])

    const code = React.useMemo(() => createComponentCode({ columns, data, metadata: ACCOUNT_METADATA, formXml }), [columns, data, formXml])

    const onUndoStackChange = React.useCallback((count: number, run: (() => void) | null) => setUndo({ count, run }), [])

    const onFormXmlChange = (text: string) => {
        const { value } = parse(text)
        if (value) {
            setColumns(current => addMissingColumns(current, value))
        }
        setFormXml(text)
    }

    const onDataChange = (text = '') => {
        try {
            setData(JSON.parse(text))
            setDataError(undefined)
        } catch (error) {
            setDataError((error as Error).message)
        }
    }

    const onCopy = async (text: string) => {
        await navigator.clipboard.writeText(text)
        setIsCopied(true)
        setTimeout(() => setIsCopied(false), 1500)
    }

    const onReset = () => {
        setFormXml(ACCOUNT_FORM_XML)
        setColumns(ACCOUNT_COLUMNS)
        setData(ACCOUNT_DATA)
        setDataError(undefined)
    }

    const { hint } = VIEWS.find(candidate => candidate.key === view)!
    const copied: Partial<Record<TView, { name: string, text: string }>> = {
        formxml: { name: 'FormXml', text: formXml },
        code: { name: 'code', text: code },
    }
    const copy = copied[view]

    return <div className={styles.root}>
        <PageHeader title='Form builder' lead='Lay a form out with the mouse, try it, and copy the component that draws it.' />
        <div>
            <Pivot selectedKey={view} onLinkClick={item => setView(item!.props.itemKey as TView)} overflowBehavior='menu' overflowAriaLabel='More'>
                {VIEWS.map(({ key, title }) => <PivotItem key={key} itemKey={key} headerText={title} />)}
            </Pivot>
            <div className={styles.bar}>
                <Text className={styles.hint}>{hint}</Text>
                <div className={styles.commands}>
                    {view === 'design' && <ActionButton iconProps={{ iconName: 'Undo' }} text={undo.count > 0 ? `Undo (${undo.count})` : 'Undo'} disabled={!undo.run} onClick={() => undo.run?.()} />}
                    {(view === 'design' || parsed.error) && <ActionButton iconProps={{ iconName: 'Refresh' }} text='Start again' onClick={onReset} />}
                    {view === 'columns' && <ActionButton iconProps={{ iconName: 'Code' }} text={columnsMode === 'ui' ? 'Edit as JSON' : 'Edit as a list'} onClick={() => setColumnsMode(columnsMode === 'ui' ? 'json' : 'ui')} />}
                    {copy && <ActionButton iconProps={{ iconName: isCopied ? 'CheckMark' : 'Copy' }} text={isCopied ? 'Copied' : `Copy ${copy.name}`} onClick={() => onCopy(copy.text)} />}
                    {LANGUAGE_VIEWS.includes(view) && <Dropdown
                        ariaLabel='Language'
                        selectedKey={language}
                        options={formTranslationLanguageOptions}
                        onChange={(_, option) => setLanguage(Number(option!.key))}
                        styles={{ root: { width: 200 } }} />}
                </div>
            </div>
            {/* a control reads the language when it mounts */}
            <PcfContextProvider key={language} userSettings={{ lcid: language }}>
                <div className={styles.content}>
                    {parsed.error && LANGUAGE_VIEWS.includes(view) && <MessageBar messageBarType={MessageBarType.error}>
                        The FormXml cannot be read. Fix it on the FormXml tab, or press Start again.
                    </MessageBar>}
                    {view === 'design' && !parsed.error && <FormXmlBuilderPanel
                        formXmlText={formXml}
                        parsedFormXml={parsed.value}
                        builderError={parsed.error}
                        onFormXmlTextChange={setFormXml}
                        selectedLanguageCode={language}
                        onLoad={onLoad}
                        columns={columns}
                        onUndoStackChange={onUndoStackChange} />}
                    {view === 'try' && !parsed.error && <Form.Xrm.Root onLoad={onLoad} />}
                    {view === 'columns' && <div className={styles.fixedHeight}>
                        <ModelBuilderPanel
                            columns={columns}
                            onChange={setColumns}
                            editorMode={columnsMode}
                            onEditorModeChange={setColumnsMode}
                            lockedFieldNames={usedColumns}
                            primaryIdAttribute={ACCOUNT_METADATA.PrimaryIdAttribute} />
                    </div>}
                    {view === 'data' && <>
                        {dataError && <MessageBar messageBarType={MessageBarType.error}>{dataError}</MessageBar>}
                        <Editor height={520} language='json' defaultValue={JSON.stringify(data, null, 2)} onChange={onDataChange} options={baseEditorOptions} theme={monacoTheme} />
                    </>}
                    {view === 'translations' && !parsed.error && <FormXmlTranslationsPanel
                        formXmlText={formXml}
                        parsedFormXml={parsed.value}
                        builderError={parsed.error}
                        onFormXmlTextChange={setFormXml}
                        selectedLanguageCode={language} />}
                    {view === 'formxml' && <>
                        {parsed.error && <MessageBar messageBarType={MessageBarType.error}>{parsed.error}</MessageBar>}
                        <FormXmlEditor value={formXml} onChange={onFormXmlChange} hideLabel />
                    </>}
                    {view === 'code' && <Editor height={600} language='typescript' path='MyForm.tsx' value={code} options={{ ...baseEditorOptions, readOnly: true }} theme={monacoTheme} />}
                </div>
            </PcfContextProvider>
        </div>
    </div>
}
