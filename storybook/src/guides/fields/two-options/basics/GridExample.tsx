import React from 'react'
import { Icon, Stack, Text, useTheme } from '@fluentui/react'
import { TwoOptions, usePcfContext } from '@talxis/base-controls'

const CHANNELS = [
    { key: 'email', name: 'Email', iconName: 'Mail' },
    { key: 'sms', name: 'Text messages', iconName: 'CellPhone' },
    { key: 'push', name: 'Push notifications', iconName: 'Ringer' },
]

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [channels, setChannels] = React.useState<Record<string, boolean>>({ email: true, sms: false, push: true })
    return <Stack tokens={{ childrenGap: 4 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge' styles={{ root: { marginBottom: 8 } }}>Notifications</Text>
        {CHANNELS.map(channel => <Stack key={channel.key} horizontal verticalAlign='center' horizontalAlign='space-between' styles={{ root: {
            padding: '6px 0', borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        } }}>
            <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }}>
                <Icon iconName={channel.iconName} styles={{ root: { fontSize: 18, color: theme.palette.themePrimary } }} />
                <Text>{channel.name}</Text>
            </Stack>
            <TwoOptions
                context={context}
                parameters={{ value: { raw: channels[channel.key], attributes: { Options: [{ Value: 0, Label: 'Off', Color: '' }, { Value: 1, Label: 'On', Color: '' }] } } }}
                onNotifyOutputChanged={outputs => setChannels({ ...channels, [channel.key]: !!outputs.value })} />
        </Stack>)}
    </Stack>
}
