import React from 'react'
import { Persona, PersonaSize, Stack, Text, useTheme } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, IDatasetControl } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { createEmployeesProvider } from './employees'

const EmployeeCard = (props: { employee?: IRecord }) => {
    const theme = useTheme()
    const { employee } = props
    return <Stack aria-label='Employee card' tokens={{ childrenGap: 12 }} styles={{ root: {
        flex: '1 1 240px', padding: 20, borderRadius: theme.effects.roundedCorner4, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        {employee
            ? <>
                <Persona text={employee.getFormattedValue('name') ?? ''} secondaryText={employee.getFormattedValue('role') ?? ''} size={PersonaSize.size56} />
                <Text>{employee.getFormattedValue('department')} in {employee.getFormattedValue('office')}</Text>
                <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>With us since {employee.getFormattedValue('started')}</Text>
            </>
            : <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>Click a person in the list.</Text>}
    </Stack>
}

const GridExample = () => {
    const [employee, setEmployee] = React.useState<IRecord>()

    //runs for every grid the control draws, and lets go of each one as it goes
    const onSetup = (control: IDatasetControl) => control.parts.observe('grid', grid =>
        grid.services.get('rows').events.addEventListener('onRowClicked', setEmployee))

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Stack.Item grow styles={{ root: { flex: '1 1 460px', minWidth: 0 } }}>
            <DatasetControl onSetup={onSetup} onLoad={async () => ({ provider: createEmployeesProvider() })}>
                <DatasetControl.Body>
                    <ClientSideGrid />
                </DatasetControl.Body>
            </DatasetControl>
        </Stack.Item>
        <EmployeeCard employee={employee} />
    </Stack>
}
