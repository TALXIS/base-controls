import React from 'react'
import dayjs from 'dayjs'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const WEEKENDS = [0, 6]
const BANK_HOLIDAYS = [
    { date: '2026-04-03', name: 'Good Friday' },
    { date: '2026-04-06', name: 'Easter Monday' },
    { date: '2026-05-04', name: 'Early May bank holiday' },
]

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [delivery, setDelivery] = React.useState<Date | null>(new Date(2026, 3, 1))
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 380, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Delivery day</Label>
            <DateTime
                context={context}
                parameters={{
                    value: { raw: delivery, attributes: { Format: 'DateOnly', Behavior: 2 } },
                    RestrictedDaysOfWeek: { raw: JSON.stringify(WEEKENDS) },
                    RestrictedDates: { raw: JSON.stringify(BANK_HOLIDAYS.map(holiday => holiday.date)) },
                }}
                onNotifyOutputChanged={outputs => setDelivery(outputs.value instanceof Date ? outputs.value : null)} />
        </Stack>
        <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>No deliveries at weekends or on bank holidays:</Text>
        <Stack horizontal wrap tokens={{ childrenGap: 6 }}>
            {BANK_HOLIDAYS.map(holiday => <Stack key={holiday.date} horizontal verticalAlign="center" tokens={{ childrenGap: 6 }} styles={{ root: { padding: '2px 10px', borderRadius: 12, background: theme.palette.neutralLighter } }}>
                <Icon iconName="Blocked2" styles={{ root: { color: theme.palette.redDark } }} />
                <Text variant="small">{dayjs(holiday.date).format('D MMM')} {holiday.name}</Text>
            </Stack>)}
        </Stack>
    </Stack>
}
