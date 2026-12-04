import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    describeTables()
    const [customer, setCustomer] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' }])
    const isPerson = customer[0]?.entityType === 'contact'
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
            <Icon iconName='Headset' styles={{ root: { fontSize: 20, color: theme.palette.themePrimary } }} />
            <Text variant='xLarge'>Case CAS-0193</Text>
        </Stack>
        <Stack>
            <Label>Customer</Label>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: customer, attributes: { Targets: ['account', 'contact'], DisplayName: 'companies and people' }, getAllViews: async () => [] },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchCustomers}
                onNotifyOutputChanged={outputs => setCustomer(outputs.value ?? [])} />
        </Stack>
        {customer.length > 0 && <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 6 }}>
            <Icon iconName={isPerson ? 'Contact' : 'CityNext'} />
            <Text>{isPerson ? 'A person is the customer' : 'A company is the customer'}</Text>
        </Stack>}
    </Stack>
}
