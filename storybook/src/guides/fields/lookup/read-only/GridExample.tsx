import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, searchRecords } from './records'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Owner</Label>
        <Lookup
            context={readOnlyContext}
            parameters={{
                value: { raw: [{ entityType: 'contact', id: 'c-2004', name: 'Jonas Weber' }], attributes: { Targets: ['contact'] }, getAllViews: async () => [] },
                EnableNavigation: { raw: false },
            }}
            onSearch={searchRecords} />
    </Stack>
}
