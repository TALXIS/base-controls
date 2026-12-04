import React from 'react'
import { Label, Persona, PersonaSize, Stack, useTheme } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const SLOT_LENGTHS = [15, 30, 45, 60, 90, 120]

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [minutes, setMinutes] = React.useState<number | null>(30)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Persona text="Dr. Eva Horáková" secondaryText="Physiotherapy, room 12" size={PersonaSize.size48} />
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Appointment length</Label>
            <Duration
                context={context}
                parameters={{
                    value: { raw: minutes },
                    DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) },
                }}
                onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
        </Stack>
    </Stack>
}
