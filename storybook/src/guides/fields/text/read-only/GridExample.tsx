import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Northwind Traders">
            <FormUi.Cell id="account-number" label="Account number">
                <TextField
                    context={readOnlyContext}
                    parameters={{
                        value: { raw: 'ACC-20481-NW', type: 'SingleLine.Text' },
                        EnableCopyButton: { raw: true },
                    }}
                    onOverrideComponentProps={props => ({
                        ...props,
                        clickToCopyProps: props.clickToCopyProps && { ...props.clickToCopyProps, showOnlyOnHover: false },
                    })} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
