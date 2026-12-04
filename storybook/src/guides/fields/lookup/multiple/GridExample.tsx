import React from 'react'
import { Facepile, Icon, Label, PersonaSize, Stack, Text, useTheme } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, PEOPLE, searchPeople } from './people'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    describeTables()
    const [attendees, setAttendees] = React.useState<IRecordReference[]>(PEOPLE.slice(0, 3))
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 480, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center' wrap tokens={{ childrenGap: 8 }}>
            <Stack>
                <Text variant='xLarge'>Quarterly review</Text>
                <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 6 }}>
                    <Icon iconName='Calendar' />
                    <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>Thu 14:00 · Room Atlas</Text>
                </Stack>
            </Stack>
            <Facepile personaSize={PersonaSize.size32} personas={attendees.map(attendee => ({ personaName: attendee.name }))} />
        </Stack>
        <Stack>
            <Label>Attendees ({attendees.length})</Label>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: attendees, attributes: { Targets: ['contact'], DisplayName: 'people' }, getAllViews: async () => [] },
                    MultipleEnabled: { raw: true },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchPeople}
                onNotifyOutputChanged={outputs => setAttendees(outputs.value ?? [])} />
        </Stack>
    </Stack>
}
