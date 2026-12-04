import React from 'react'
import { Persona, PersonaSize } from '@fluentui/react'
import { ClientSideGrid, createRowSelectionModule, DatasetControl, IDatasetControlStore, useDataProviderEvents } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const EmployeeCard = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    const employee = provider.getRecordsMap()[provider.getSelectedRecordIds()[0]]
    if (!employee) {
        return <Persona text='Pick someone' secondaryText='Their card shows here' size={PersonaSize.size48} />
    }
    return <Persona
        text={employee.getFormattedValue('name') ?? ''}
        secondaryText={`${employee.getFormattedValue('role')}, ${employee.getFormattedValue('location')}`}
        tertiaryText={employee.getFormattedValue('email') ?? ''}
        size={PersonaSize.size72}
    />
}

const loadEmployees = async (): Promise<IDatasetControlStore> => {
    const provider = createEmployeesProvider()
    provider.setSelectedRecordIds(['e3'])
    return { provider }
}

const GridExample = () => <DatasetControl onLoad={loadEmployees}>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors modules={[createRowSelectionModule({ mode: 'single' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <EmployeeCard />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl>
