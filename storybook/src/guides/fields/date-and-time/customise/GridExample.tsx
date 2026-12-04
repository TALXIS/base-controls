import React from 'react'
import dayjs from 'dayjs'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const BOOKING_DAYS = 14

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const today = dayjs().startOf('day')
    const [booking, setBooking] = React.useState<Date | null>(today.add(3, 'day').toDate())
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="EatDrink" styles={{ root: { fontSize: 22, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.redDark } }} />
            <Stack>
                <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Table for four</Text>
                <Text styles={{ root: { color: theme.semanticColors.bodySubtext } }}>Bookings open {BOOKING_DAYS} days ahead</Text>
            </Stack>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Date</Label>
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
        </Stack>
    </Stack>
}
