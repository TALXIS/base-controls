import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchRecords } from './records'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [customer, setCustomer] = React.useState<IRecordReference[]>([{ entityType: 'contact', id: 'c-2002', name: 'Ravi Patel' }])
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Customer</Label>
        <Lookup
            context={context}
            parameters={{
                value: { raw: customer, attributes: { Targets: ['account', 'contact'], DisplayName: 'Customer' }, getAllViews: async () => [] },
                IsInlineNewEnabled: { raw: false },
                EnableNavigation: { raw: false },
            }}
            onSearch={searchRecords}
            onNotifyOutputChanged={outputs => setCustomer(outputs.value ?? [])} />
        <Text>Reported value: {customer.length ? `${customer[0].name}, a ${customer[0].entityType}` : 'empty'}</Text>
    </Stack>
}
