import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { ACCOUNTS, describeTables, IRecordReference, searchRecords } from './records'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [account, setAccount] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-1003', name: 'Northwind Traders' }])
    const [message, setMessage] = React.useState('Click the account, or search and pick New record.')
    const navigation = {
        ...context.navigation,
        openForm: async (options: { entityName?: string, entityId?: string }) => {
            if (options.entityId) {
                setMessage(`Open the form of ${ACCOUNTS.find(record => record.id === options.entityId)?.name}.`)
                return { savedEntityReference: [] }
            }
            const created = { entityType: 'account', id: `a-${Date.now()}`, name: `New account ${ACCOUNTS.length - 4}` }
            ACCOUNTS.push(created)
            setMessage(`Created ${created.name}.`)
            return { savedEntityReference: [created] }
        },
    }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Account</Label>
        <Lookup
            context={{ ...context, navigation }}
            parameters={{ value: { raw: account, attributes: { Targets: ['account'], DisplayName: 'Account' }, getAllViews: async () => [] } }}
            onSearch={searchRecords}
            onNotifyOutputChanged={outputs => setAccount(outputs.value ?? [])} />
        <Text>{message}</Text>
    </Stack>
}
