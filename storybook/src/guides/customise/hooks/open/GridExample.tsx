import React from 'react'
import { Grid, DatasetControl, IGrid, Panel } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { Icon, Persona, PersonaSize, Stack, Text } from '@fluentui/react'
import { loadEmployees } from './employees'

const CONTACTS = [
    { columnName: 'email', iconName: 'Mail' },
    { columnName: 'phone', iconName: 'Phone' },
    { columnName: 'office', iconName: 'CityNext' },
]

const GridExample = () => {
    const [employee, setEmployee] = React.useState<IRecord>()

    const onSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            //a handled request is not passed on to the provider
            request.isHandled = true
            setEmployee(request.record)
        })
    }

    return <>
        <DatasetControl.Root onLoad={loadEmployees} height='260px'>
            <DatasetControl.Body>
                <Grid.ClientSide onSetup={onSetup} enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
        <Panel isOpen={!!employee} headerText='Employee' isLightDismiss onDismiss={() => setEmployee(undefined)}>
            {employee && <Stack tokens={{ childrenGap: 24 }}>
                <Persona
                    size={PersonaSize.size72}
                    text={employee.getFormattedValue('fullname') ?? undefined}
                    secondaryText={employee.getFormattedValue('jobtitle') ?? undefined}
                    tertiaryText={employee.getFormattedValue('department') ?? undefined} />
                <Stack tokens={{ childrenGap: 12 }}>
                    {CONTACTS.map(contact => <Stack key={contact.columnName} horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
                        <Icon iconName={contact.iconName} />
                        <Text>{employee.getFormattedValue(contact.columnName)}</Text>
                    </Stack>)}
                </Stack>
            </Stack>}
        </Panel>
    </>
}
