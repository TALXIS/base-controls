import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(135)
    const [isApproved, setIsApproved] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isApproved } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Jan Kovář, timesheet for week 6" layout={{ lg: 1 }}>
            <Form.Ui.Cell id="logged" label="Café fit-out">
                <Duration
                    context={lockedContext}
                    parameters={{ value: { raw: minutes } }}
                    onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="approved" label="Approved">
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isApproved, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsApproved(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
