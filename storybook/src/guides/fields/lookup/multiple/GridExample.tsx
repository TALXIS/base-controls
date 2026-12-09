import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, PEOPLE, searchPeople } from './people'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [attendees, setAttendees] = React.useState<IRecordReference[]>(PEOPLE.slice(0, 3))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label='Quarterly review'>
            <Form.Ui.Cell label='Attendees'>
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
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
