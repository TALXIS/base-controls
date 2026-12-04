import React from 'react'
import { Icon, Label, Stack, Text, Toggle, useTheme } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { CERTIFICATES } from './certificates'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [certificates, setCertificates] = React.useState<number[] | null>([1, 3])
    const [isLocked, setIsLocked] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isLocked } }
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center'>
            <Stack>
                <Text variant='xLarge'>Fourth Coffee</Text>
                <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>Audited supplier</Text>
            </Stack>
            {isLocked && <Icon iconName='Lock' styles={{ root: { fontSize: 18, color: theme.palette.neutralSecondary } }} />}
        </Stack>
        <Stack>
            <Label>Certificates</Label>
            <MultiSelectOptionSet
                context={lockedContext}
                parameters={{
                    value: { raw: certificates, attributes: { Options: CERTIFICATES } },
                    EnableOptionSetColors: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setCertificates(outputs.value ?? null)} />
        </Stack>
        <Toggle label='Locked' inlineLabel checked={isLocked} onChange={(event, checked) => setIsLocked(!!checked)} />
    </Stack>
}
