import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchRecords } from './records'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [account, setAccount] = React.useState<IRecordReference[]>([])
    const error = account.length ? undefined : 'Pick the account this order is for.'
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label required>Account</Label>
        <Lookup
            context={context}
            parameters={{
                value: { raw: account, attributes: { Targets: ['account'], DisplayName: 'Account' }, getAllViews: async () => [], error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
                IsInlineNewEnabled: { raw: false },
                EnableNavigation: { raw: false },
            }}
            onSearch={searchRecords}
            onNotifyOutputChanged={outputs => setAccount(outputs.value ?? [])} />
        <Text>{error ? 'Not ready to save' : 'Ready to save'}</Text>
    </Stack>
}
