import React from 'react'
import { Label, Persona, PersonaSize, Stack, useTheme } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Persona text="Tomáš Dvořák" secondaryText="Last changed this order" size={PersonaSize.size40} />
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Created on</Label>
            <DateTime
                context={readOnlyContext}
                parameters={{ value: { raw: new Date(2026, 0, 12, 14, 5), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Modified on</Label>
            <DateTime
                context={readOnlyContext}
                parameters={{ value: { raw: new Date(2026, 1, 3, 8, 47), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
        </Stack>
    </Stack>
}
