import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Card, Grid, DatasetControl, IGrid } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { createEmployeesProvider } from './employees'

const EmployeeCard = (props: { employee?: IRecord }) => {
    const { employee } = props
    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>{employee?.getFormattedValue('name') ?? 'Who is who'}</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            {employee
                ? <Stack tokens={{ childrenGap: 8 }}>
                    <Text>{employee.getFormattedValue('role')}</Text>
                    <Text>Office: {employee.getFormattedValue('office')}</Text>
                    <Text>Phone: {employee.getFormattedValue('phone')}</Text>
                    <Text>With us since {employee.getFormattedValue('started')}</Text>
                </Stack>
                : <Text>Click a person in the list.</Text>}
        </Card.Body>
    </Card.Root>
}

const GridExample = () => {
    const [employee, setEmployee] = React.useState<IRecord>()

    const onGridSetup = (grid: IGrid) => grid.rows.events.addEventListener('onRowClicked', setEmployee)

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Stack.Item grow styles={{ root: { flex: '1 1 380px', minWidth: 0 } }}>
            <DatasetControl.Root onLoad={async () => ({ provider: createEmployeesProvider() })}>
                <DatasetControl.Body>
                    <Grid.ClientSide onSetup={onGridSetup} />
                </DatasetControl.Body>
            </DatasetControl.Root>
        </Stack.Item>
        <Stack.Item grow styles={{ root: { flex: '1 1 240px' } }}>
            <EmployeeCard employee={employee} />
        </Stack.Item>
    </Stack>
}
