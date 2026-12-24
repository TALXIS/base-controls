import type { IColumn } from '@talxis/frontend/data'
import { formatXml } from '../formatXml'

interface IComponentCodeParameters {
    columns: IColumn[]
    data: Record<string, unknown>
    metadata: { PrimaryIdAttribute: string, PrimaryNameAttribute: string }
    formXml: string
}

const indent = (text: string) => text.split('\n').map(line => `    ${line}`).join('\n')

const toCode = (value: unknown) => JSON.stringify(value, null, 4)
    .replace(/^(\s*)"([A-Za-z_]\w*)":/gm, '$1$2:')

//an option or a flat column reads better on one line
const toRows = (columns: IColumn[]) => `[\n${columns.map(column => {
    const { metadata, ...rest } = column
    const { OptionSet, ...others } = (metadata ?? {}) as Record<string, any>
    const options = OptionSet?.map((option: unknown) => `        ${inline(option)},`).join('\n')
    const metadataCode = options
        ? `{ ${inline(others).slice(2, -2)}, OptionSet: [\n${options}\n    ] }`
        : inline(others)
    return `    { ${inline(rest).slice(2, -2)}, metadata: ${metadataCode} },`
}).join('\n')}\n]`

const inline = (value: unknown) => toCode(value).replace(/\n\s*/g, ' ')

const toTemplate = (text: string) => text.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${')

/** A whole component that draws the form: columns, data and FormXml included. */
export const createComponentCode = (parameters: IComponentCodeParameters) => `import React from 'react'
import { createMemoryRecord, Form } from '@talxis/frontend'
import type { IColumn } from '@talxis/frontend/data'

const COLUMNS: IColumn[] = ${toRows(parameters.columns)}

//in your app, load the record from your server
const DATA = ${toCode(parameters.data)}

const FORM_XML = \`
${indent(toTemplate(formatXml(parameters.formXml)))}
\`

const record = createMemoryRecord({
    columns: COLUMNS,
    data: DATA,
    metadata: ${inline(parameters.metadata)},
})

export const MyForm = () => <Form.Xrm.Root onLoad={async () => ({ record, formXml: FORM_XML })} />
`
