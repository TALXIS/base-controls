import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 400, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="Lock" styles={{ root: { fontSize: 20, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.neutralSecondary } }} />
            <Stack>
                <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Northwind Traders</Text>
                <Text styles={{ root: { color: theme.semanticColors.bodySubtext } }}>Set by the billing system</Text>
            </Stack>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Account number</Label>
            <TextField
                context={readOnlyContext}
                parameters={{
                    value: { raw: 'ACC-20481-NW', type: 'SingleLine.Text' },
                    EnableCopyButton: { raw: true },
                }}
                onOverrideComponentProps={props => ({
                    ...props,
                    clickToCopyProps: props.clickToCopyProps && { ...props.clickToCopyProps, showOnlyOnHover: false },
                })} />
        </Stack>
    </Stack>
}
