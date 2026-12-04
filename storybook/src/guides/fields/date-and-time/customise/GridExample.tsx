import React from 'react'
import dayjs from 'dayjs'
import { Stack } from '@fluentui/react'
import { DateTime, FormUi, usePcfContext } from '@talxis/base-controls'

const BOOKING_DAYS = 14

const GridExample = () => {
    const context = usePcfContext()
    const today = dayjs().startOf('day')
    const [booking, setBooking] = React.useState<Date | null>(today.add(3, 'day').toDate())
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label={`Table for four, up to ${BOOKING_DAYS} days ahead`}>
            <FormUi.Cell id="date" label="Date">
                <DateTime
                    context={context}
                    parameters={{ value: { raw: booking, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                    onNotifyOutputChanged={outputs => setBooking(outputs.value instanceof Date ? outputs.value : null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        minDate: today.toDate(),
                        maxDate: today.add(BOOKING_DAYS, 'day').toDate(),
                        allowTextInput: false,
                    })} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
