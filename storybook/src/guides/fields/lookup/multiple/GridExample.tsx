import React from 'react'
import { Form, Lookup, TextField, usePcfContext } from '@talxis/frontend'
import { IRecordReference, PEOPLE, searchPeople } from './people'

const SMALL_ROOM_SEATS = 4

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [attendees, setAttendees] = React.useState<IRecordReference[]>(PEOPLE.slice(0, 3))
    const room = attendees.length > SMALL_ROOM_SEATS ? 'Boardroom, 12 seats' : `Room 2, ${SMALL_ROOM_SEATS} seats`
    return <Form.Ui.Section label='Quarterly review' cellLabelPosition='Top' layout={{ lg: 3 }}>
        <Form.Ui.Cell id='attendees' label='Attendees' colspan={2}>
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
        <Form.Ui.Cell id='room' label='Meeting room'>
            <TextField context={readOnlyContext} parameters={{ value: { raw: room } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
