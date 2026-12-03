import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchRecords } from './records'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [account, setAccount] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-1001', name: 'Contoso Coffee' }])
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Account</Label>
        <Lookup
            context={context}
            parameters={{
                value: { raw: account, attributes: { Targets: ['account'], DisplayName: 'Account' }, getAllViews: async () => [] },
                IsInlineNewEnabled: { raw: false },
                EnableNavigation: { raw: false },
            }}
            onSearch={searchRecords}
            onNotifyOutputChanged={outputs => setAccount(outputs.value ?? [])} />
        <Text>Reported value: {account.length ? `${account[0].name} (${account[0].id})` : 'empty'}</Text>
    </Stack>
}
