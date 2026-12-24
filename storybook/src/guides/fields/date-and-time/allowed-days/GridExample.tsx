import React from 'react'
import dayjs from 'dayjs'
import { DateTime, Decimal, Form, TextField, usePcfContext } from '@talxis/frontend'

const BOOKING_DAYS = 14
const MONDAY = 1

const GridExample = () => {
    const context = usePcfContext()
    const today = dayjs().startOf('day')
    const [name, setName] = React.useState<string | null>('Omar Haddad')
    const [guests, setGuests] = React.useState<number | null>(4)
    const [evening, setEvening] = React.useState<Date | null>(null)
    return <Form.Ui.Section label="Book a table" cellLabelPosition="Top">
        <Form.Ui.Cell id="name" label="Name">
            <TextField
                context={context}
                parameters={{ value: { raw: name } }}
                onNotifyOutputChanged={outputs => setName(outputs.value || null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="guests" label="Guests">
            <Decimal
                context={context}
                parameters={{ value: { raw: guests, type: 'Whole.None' }, EnableSpinButton: { raw: true } }}
                onNotifyOutputChanged={outputs => setGuests(outputs.value ?? null)} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id="evening" label="Evening, up to two weeks ahead">
            <DateTime
                context={context}
                parameters={{
                    value: { raw: evening, attributes: { Format: 'DateOnly', Behavior: 2 } },
                    RestrictedDaysOfWeek: { raw: JSON.stringify([MONDAY]) },
                    RestrictedDates: { raw: JSON.stringify([today.add(5, 'day').format('YYYY-MM-DD')]) },
                }}
                onNotifyOutputChanged={outputs => setEvening(outputs.value ?? null)}
                onOverrideComponentProps={props => ({ ...props, minDate: today.toDate(), maxDate: today.add(BOOKING_DAYS, 'day').toDate() })} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
