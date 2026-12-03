import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Duration, DURATION_LABELS, LabelsProvider, translateLabels, usePcfContext } from '@talxis/base-controls'

const SHORT_UNITS = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'm, min, mins, minute, minutes',
    'duration.hourWords': 'h, hr, hrs, hour, hours',
    'duration.dayWords': 'd, day, days',
})

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(150)
    return <LabelsProvider labels={SHORT_UNITS}>
        <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
            <Label>Travel time (try 3 h or 45 m)</Label>
            <Duration
                context={context}
                parameters={{ value: { raw: minutes } }}
                onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
            <Text>Reported value: {minutes === null ? 'empty' : `${minutes} minutes`}</Text>
        </Stack>
    </LabelsProvider>
}
