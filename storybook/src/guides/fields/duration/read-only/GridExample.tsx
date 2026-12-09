import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Jan Kovář, timesheet for week 6">
            <Form.Ui.Cell id="logged" label="Café fit-out">
                <Duration context={readOnlyContext} parameters={{ value: { raw: 135 } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
