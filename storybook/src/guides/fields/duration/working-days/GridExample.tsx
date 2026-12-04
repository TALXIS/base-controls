import React from 'react'
import { Label, Stack, Text, useTheme } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const CLOCKS = [
    { name: 'Calendar time', hint: 'A day is 24 hours', hoursPerDay: 24 },
    { name: 'Working time', hint: 'A day is 8 hours', hoursPerDay: 8 },
]

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [minutes, setMinutes] = React.useState<number | null>(3 * 8 * 60)
    return <Stack tokens={{ childrenGap: 16 }}>
        <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            {CLOCKS.map(clock => <Stack key={clock.name} tokens={{ childrenGap: 4 }} styles={{ root: { width: 220, padding: 16, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
                <Label>{clock.name}</Label>
                <Duration
                    context={context}
                    parameters={{
                        value: { raw: minutes },
                        HoursPerDay: { raw: clock.hoursPerDay },
                    }}
                    onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
                <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{clock.hint}</Text>
            </Stack>)}
        </Stack>
        <Text>Estimated effort you get back: <code>{minutes ?? 'null'}</code> minutes</Text>
    </Stack>
}
