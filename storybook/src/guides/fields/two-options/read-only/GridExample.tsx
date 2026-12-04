import React from 'react'
import { Icon, Label, Persona, PersonaSize, Stack, useTheme } from '@fluentui/react'
import { TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 380, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Persona text='Omar Haddad' secondaryText='Customer since 2019' size={PersonaSize.size48} />
        <Stack horizontal verticalAlign='center' horizontalAlign='space-between'>
            <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <Icon iconName='Lock' styles={{ root: { color: theme.palette.neutralSecondary } }} />
                <Label>Identity checked by the bank</Label>
            </Stack>
            <TwoOptions
                context={readOnlyContext}
                parameters={{
                    value: { raw: true, attributes: { Options: [{ Value: 0, Label: 'Not verified', Color: '' }, { Value: 1, Label: 'Verified', Color: '' }] } },
                }} />
        </Stack>
    </Stack>
}
