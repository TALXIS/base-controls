import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, PEOPLE, searchPeople } from './people'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [attendees, setAttendees] = React.useState<IRecordReference[]>(PEOPLE.slice(0, 3))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label='Quarterly review'>
            <FormUi.Cell label='Attendees'>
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
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
