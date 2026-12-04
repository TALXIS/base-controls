import React from 'react'
import { Stack } from '@fluentui/react'
import { Decimal, FormUi, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Paper cups, 250 ml">
            <FormUi.Cell id="stock" label="Units in stock">
                <Decimal
                    context={readOnlyContext}
                    parameters={{
                        value: { raw: 1840, type: 'Whole.None' },
                        EnableSpinButton: { raw: true },
                    }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
