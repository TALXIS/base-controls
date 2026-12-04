import React from 'react'
import { Icon, Label, Stack, useTheme } from '@fluentui/react'
import { Duration, DURATION_LABELS, LabelsProvider, translateLabels, usePcfContext } from '@talxis/base-controls'

const SHORT_UNITS = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'm, min, mins, minute, minutes',
    'duration.hourWords': 'h, hr, hrs, hour, hours',
    'duration.dayWords': 'd, day, days',
})

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [outbound, setOutbound] = React.useState<number | null>(150)
    const [inbound, setInbound] = React.useState<number | null>(45)
    return <LabelsProvider labels={SHORT_UNITS}>
        <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
            <Stack tokens={{ childrenGap: 4 }}>
                <Label><Icon iconName="Airplane" /> Flight to Lisbon</Label>
                <Duration
                    context={context}
                    parameters={{ value: { raw: outbound } }}
                    onNotifyOutputChanged={outputs => setOutbound(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Stack>
            <Stack tokens={{ childrenGap: 4 }}>
                <Label><Icon iconName="Train" /> Train to the hotel</Label>
                <Duration
                    context={context}
                    parameters={{ value: { raw: inbound } }}
                    onNotifyOutputChanged={outputs => setInbound(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Stack>
        </Stack>
    </LabelsProvider>
}
