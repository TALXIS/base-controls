import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, DateTime, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Order 1042">
            <Form.Ui.Cell id="created" label="Created on">
                <DateTime
                    context={readOnlyContext}
                    parameters={{ value: { raw: new Date(2026, 0, 12, 14, 5), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="modified" label="Modified on">
                <DateTime
                    context={readOnlyContext}
                    parameters={{ value: { raw: new Date(2026, 1, 3, 8, 47), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
