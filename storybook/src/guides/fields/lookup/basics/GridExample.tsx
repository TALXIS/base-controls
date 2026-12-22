import React from 'react'
import { Form, Lookup, TextField, usePcfContext } from '@talxis/frontend'
import { CUSTOMERS, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [value, setValue] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-1001', name: 'Contoso Coffee' }])
    const customer = CUSTOMERS.find(candidate => candidate.id === value[0]?.id)
    return <Form.Ui.Section label='New order' cellLabelPosition='Top'>
        <Form.Ui.Cell id='customer' label='Customer'>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: value, attributes: { Targets: ['account'], DisplayName: 'customers' }, getAllViews: async () => [] },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchCustomers}
                onNotifyOutputChanged={outputs => setValue(outputs.value ?? [])} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='ships-to' label='Ships to'>
            <TextField context={readOnlyContext} parameters={{ value: { raw: customer?.city ?? null } }} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='pays-within' label='Pays within'>
            <TextField context={readOnlyContext} parameters={{ value: { raw: customer?.paysWithin ?? null } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
