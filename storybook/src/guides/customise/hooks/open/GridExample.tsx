import React from 'react'
import { DatasetControl, Field, Grid, IGrid, Panel } from '@talxis/frontend'
import { IRecord } from '@talxis/frontend/data'
import { DefaultButton, PrimaryButton, Stack } from '@fluentui/react'
import { loadEmployees } from './employees'

const DETAILS = [
    { columnName: 'jobtitle', label: 'Job title', iconName: 'Work' },
    { columnName: 'department', label: 'Department', iconName: 'Group' },
    { columnName: 'office', label: 'Office', iconName: 'CityNext' },
    { columnName: 'phone', label: 'Phone', iconName: 'Phone' },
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
        <DatasetControl.Root onLoad={loadEmployees} height='270px'>
            <DatasetControl.Body>
                <Grid.ClientSide onSetup={onSetup} enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
        <Panel isOpen={!!employee} headerText={employee?.getFormattedValue('fullname') ?? ''} isLightDismiss onDismiss={() => setEmployee(undefined)}>
            {employee && <Stack tokens={{ childrenGap: 24, padding: '16px 0' }}>
                <Field.List>
                    {DETAILS.map(({ columnName, label, iconName }) => <Field.Value key={columnName} label={label} iconName={iconName}>
                        {employee.getFormattedValue(columnName)}
                    </Field.Value>)}
                </Field.List>
                <Stack horizontal tokens={{ childrenGap: 8 }}>
                    <PrimaryButton text='Call' iconProps={{ iconName: 'Phone' }} href={`tel:${employee.getValue('phone')}`} />
                    <DefaultButton text='Send email' iconProps={{ iconName: 'Mail' }} href={`mailto:${employee.getValue('email')}`} />
                </Stack>
            </Stack>}
        </Panel>
    </>
}
