import React from 'react'
import { Label, Persona, PersonaSize, Stack, Text, useTheme } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Persona text="Jan Kovář" secondaryText="Timesheet, week 6" size={PersonaSize.size48} />
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Time logged on Café fit-out</Label>
            <Duration context={readOnlyContext} parameters={{ value: { raw: 135 } }} />
        </Stack>
        <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>Approved by the project manager</Text>
    </Stack>
}
