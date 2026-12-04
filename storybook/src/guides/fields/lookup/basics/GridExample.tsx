import React from 'react'
import { Label, Persona, PersonaSize, Stack, Text, useTheme } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { CUSTOMERS, describeTables, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    describeTables()
    const [value, setValue] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-1001', name: 'Contoso Coffee' }])
    const customer = CUSTOMERS.find(candidate => candidate.id === value[0]?.id)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge'>New order</Text>
        <Stack>
            <Label>Customer</Label>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: value, attributes: { Targets: ['account'], DisplayName: 'customers' }, getAllViews: async () => [] },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchCustomers}
                onNotifyOutputChanged={outputs => setValue(outputs.value ?? [])} />
        </Stack>
        <Stack styles={{ root: { padding: 12, borderRadius: 6, background: theme.palette.neutralLighter } }}>
            {customer
                ? <Persona text={customer.name} secondaryText={`${customer.industry} · ${customer.city}`} size={PersonaSize.size48} />
                : <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>No customer picked yet.</Text>}
        </Stack>
    </Stack>
}
