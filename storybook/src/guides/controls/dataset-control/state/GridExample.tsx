import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { ClientSideGrid, createSortingModule, DatasetControl, StateProvider } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'

const GridExample = () => {
    const [isOpen, setIsOpen] = React.useState(true)
    return <StateProvider>
        <DefaultButton text={isOpen ? 'Close the list' : 'Open the list'} onClick={() => setIsOpen(!isOpen)} />
        {isOpen && <DatasetControl stateKey='tickets' onLoad={async () => ({ provider: createTicketsProvider(5) })} height='360px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <ClientSideGrid enableOptionSetColors modules={[createSortingModule()]} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl>}
    </StateProvider>
}
