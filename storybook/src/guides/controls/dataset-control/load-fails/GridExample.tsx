import React from 'react'
import { Toggle } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'

const GridExample = () => {
    const [isServiceUp, setIsServiceUp] = React.useState(false)
    const isServiceUpRef = React.useRef(isServiceUp)
    isServiceUpRef.current = isServiceUp

    //stands in for your API
    const loadTickets = async (): Promise<IDatasetControlStore> => {
        await new Promise(resolve => setTimeout(resolve, 600))
        if (!isServiceUpRef.current) {
            throw Object.assign(new Error('The ticket service did not answer.'), { cause: 'GET /api/tickets returned 503 Service Unavailable.' })
        }
        return { provider: createTicketsProvider() }
    }

    return <>
        <Toggle label='Ticket service' inlineLabel onText='Up' offText='Down' checked={isServiceUp} onChange={(_, checked) => setIsServiceUp(!!checked)} />
        <DatasetControl onLoad={loadTickets}>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl>
    </>
}
