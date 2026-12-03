import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchRecords } from './records'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [attendees, setAttendees] = React.useState<IRecordReference[]>([
        { entityType: 'contact', id: 'c-2001', name: 'Ana Bowman' },
        { entityType: 'contact', id: 'c-2003', name: 'Mia Chen' },
    ])
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 480 } }}>
        <Label>Attendees</Label>
        <Lookup
            context={context}
            parameters={{
                value: { raw: attendees, attributes: { Targets: ['contact'], DisplayName: 'Attendees' }, getAllViews: async () => [] },
                MultipleEnabled: { raw: true },
                IsInlineNewEnabled: { raw: false },
                EnableNavigation: { raw: false },
            }}
            onSearch={searchRecords}
            onNotifyOutputChanged={outputs => setAttendees(outputs.value ?? [])} />
        <Text>Reported value: {attendees.map(attendee => attendee.name).join(', ') || 'empty'}</Text>
    </Stack>
}
