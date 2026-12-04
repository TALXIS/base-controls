import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [customer, setCustomer] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' }])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Case CAS-0193'>
            <FormUi.Cell label='Customer'>
                <Lookup
                    context={context}
                    parameters={{
                        value: { raw: customer, attributes: { Targets: ['account', 'contact'], DisplayName: 'companies and people' }, getAllViews: async () => [] },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchCustomers}
                    onNotifyOutputChanged={outputs => setCustomer(outputs.value ?? [])} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
