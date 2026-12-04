import React from 'react'
import { Icon, Label, ProgressIndicator, Stack, Text, useTheme } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const IN_STOCK = 1840
const CAPACITY = 2400

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="Package" styles={{ root: { fontSize: 22, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.orangeLighter } }} />
            <Stack>
                <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Paper cups, 250 ml</Text>
                <Text styles={{ root: { color: theme.semanticColors.bodySubtext } }}>Counted by the warehouse</Text>
            </Stack>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Units in stock</Label>
            <Decimal
                context={readOnlyContext}
                parameters={{
                    value: { raw: IN_STOCK, type: 'Whole.None' },
                    EnableSpinButton: { raw: true },
                }} />
        </Stack>
        <ProgressIndicator percentComplete={IN_STOCK / CAPACITY} description={`${Math.round(IN_STOCK / CAPACITY * 100)} % of shelf space`} />
    </Stack>
}
