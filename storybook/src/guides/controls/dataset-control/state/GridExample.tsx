import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { ClientSideGrid, createSortingModule, DatasetControl, StateProvider } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const GridExample = () => {
    const [isOpen, setIsOpen] = React.useState(true)
    return <StateProvider>
        <DefaultButton iconProps={{ iconName: isOpen ? 'ChromeClose' : 'OpenPane' }} text={isOpen ? 'Close the list' : 'Open the list'} onClick={() => setIsOpen(!isOpen)} />
        {isOpen && <DatasetControl stateKey='employees' onLoad={async () => ({ provider: createEmployeesProvider(5) })}>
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
