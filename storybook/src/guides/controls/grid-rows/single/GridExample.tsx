import React from 'react'
import { IPersonaStyleProps, IPersonaStyles, Persona, PersonaSize } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControlStore, useDataProviderEvents } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const getPersonaStyles = ({ theme }: IPersonaStyleProps): Partial<IPersonaStyles> => ({
    secondaryText: { color: theme.semanticColors.bodyText },
    tertiaryText: { color: theme.semanticColors.bodyText },
})

const EmployeeCard = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    const employee = provider.getRecordsMap()[provider.getSelectedRecordIds()[0]]
    if (!employee) {
        return <Persona text='Pick someone' secondaryText='Their card shows here' size={PersonaSize.size48} styles={getPersonaStyles} />
    }
    return <Persona
        text={employee.getFormattedValue('name') ?? ''}
        secondaryText={`${employee.getFormattedValue('role')}, ${employee.getFormattedValue('location')}`}
        tertiaryText={employee.getFormattedValue('email') ?? ''}
        size={PersonaSize.size72}
        styles={getPersonaStyles}
    />
}

const loadEmployees = async (): Promise<IDatasetControlStore> => {
    const provider = createEmployeesProvider()
    provider.setSelectedRecordIds(['e3'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'single' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <EmployeeCard />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
