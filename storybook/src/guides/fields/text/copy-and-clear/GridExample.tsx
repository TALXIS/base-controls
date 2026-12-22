import React from 'react'
import { Form, TextField, usePcfContext } from '@talxis/frontend'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [reference, setReference] = React.useState<string | null>('Invoice 2041, March')
    return <Form.Ui.Section label='Pay Northwind Traders' cellLabelPosition='Top'>
        <Form.Ui.Cell id='account' label='Account number'>
            <TextField
                context={readOnlyContext}
                parameters={{ value: { raw: 'CZ65 0800 0000 1920 0014 5399' }, EnableCopyButton: { raw: true } }}
                onOverrideComponentProps={props => ({
                    ...props,
                    clickToCopyProps: props.clickToCopyProps && { ...props.clickToCopyProps, showOnlyOnHover: false, successText: 'Copied' },
                })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='reference' label='Payment reference'>
            <TextField
                context={context}
                parameters={{ value: { raw: reference }, EnableDeleteButton: { raw: true } }}
                onNotifyOutputChanged={outputs => setReference(outputs.value || null)}
                onOverrideComponentProps={props => ({
                    ...props,
                    deleteButtonProps: props.deleteButtonProps && { ...props.deleteButtonProps, showOnlyOnHover: false },
                })} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
