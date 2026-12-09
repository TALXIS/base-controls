import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Paper cups, 250 ml">
            <Form.Ui.Cell id="stock" label="Units in stock">
                <Decimal
                    context={readOnlyContext}
                    parameters={{
                        value: { raw: 1840, type: 'Whole.None' },
                        EnableSpinButton: { raw: true },
                    }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
