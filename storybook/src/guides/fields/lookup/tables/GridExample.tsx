import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [customer, setCustomer] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' }])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Case CAS-0193'>
            <Form.Ui.Cell label='Customer'>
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
        </Form.Ui.Section>
    </Stack>
}
