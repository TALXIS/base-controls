import React from 'react'
import { Toggle } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const GridExample = () => {
    const [isServiceUp, setIsServiceUp] = React.useState(false)
    const isServiceUpRef = React.useRef(isServiceUp)
    isServiceUpRef.current = isServiceUp

    //stands in for your API
    const loadInvoices = async (): Promise<IDatasetControlStore> => {
        await new Promise(resolve => setTimeout(resolve, 600))
        if (!isServiceUpRef.current) {
            throw Object.assign(new Error('The invoice service did not answer.'), { cause: 'GET /api/invoices returned 503 Service Unavailable.' })
        }
        return { provider: createInvoicesProvider() }
    }

    return <>
        <Toggle label='Invoice service' inlineLabel onText='Up' offText='Down' checked={isServiceUp} onChange={(_, checked) => setIsServiceUp(!!checked)} />
        <DatasetControl.Root onLoad={loadInvoices}>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </>
}
