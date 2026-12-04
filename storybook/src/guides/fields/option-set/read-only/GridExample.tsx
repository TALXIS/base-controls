import React from 'react'
import { Icon, Label, Stack, Text, Toggle, useTheme } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { INVOICE_STATUSES } from './statuses'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [status, setStatus] = React.useState<number | null>(3)
    const [isLocked, setIsLocked] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isLocked } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 380, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center'>
            <Stack>
                <Text variant='xLarge'>Invoice INV-2041</Text>
                <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>Coho Winery · $3,480</Text>
            </Stack>
            {isLocked && <Icon iconName='Lock' styles={{ root: { fontSize: 18, color: theme.palette.neutralSecondary } }} />}
        </Stack>
        <Stack>
            <Label>Status</Label>
            <OptionSet
                context={lockedContext}
                parameters={{
                    value: { raw: status, attributes: { Options: INVOICE_STATUSES } },
                    EnableOptionSetColors: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setStatus(outputs.value ?? null)} />
        </Stack>
        <Toggle label='Locked' inlineLabel checked={isLocked} onChange={(event, checked) => setIsLocked(!!checked)} />
    </Stack>
}
