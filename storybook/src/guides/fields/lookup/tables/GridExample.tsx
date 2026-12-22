import React from 'react'
import { Form, Lookup, TextField, usePcfContext } from '@talxis/frontend'
import { IRecordReference, searchCustomers, TABLES } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [subject, setSubject] = React.useState<string | null>('Suitcase lost in Oslo')
    const [customer, setCustomer] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' }])
    return <Form.Ui.Section label='Case CAS-0193' cellLabelPosition='Top'>
        <Form.Ui.Cell id='customer' label='Customer'>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: customer, attributes: { Targets: ['account', 'contact'], DisplayName: 'companies and people' }, getAllViews: async () => [] },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchCustomers}
                onNotifyOutputChanged={outputs => setCustomer(outputs.value ?? [])} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='kind' label='Kind of customer'>
            <TextField context={readOnlyContext} parameters={{ value: { raw: customer.length ? TABLES[customer[0].entityType].DisplayName : null } }} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='subject' label='Subject'>
            <TextField
                context={context}
                parameters={{ value: { raw: subject } }}
                onNotifyOutputChanged={outputs => setSubject(outputs.value || null)} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
