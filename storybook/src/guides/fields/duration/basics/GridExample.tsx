import React from 'react'
import { Icon, Stack, Text, useTheme } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'
import { AGENDA, IAgendaItem } from './agenda'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [agenda, setAgenda] = React.useState<IAgendaItem[]>(AGENDA)
    const total = agenda.reduce((sum, item) => sum + (item.minutes ?? 0), 0)
    const setMinutes = (topic: string, minutes: number | null) => setAgenda(current => current.map(item => item.topic === topic ? { ...item, minutes } : item))
    return <Stack tokens={{ childrenGap: 10 }} styles={{ root: { maxWidth: 420, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Launch workshop agenda</Text>
        {agenda.map(item => <Stack key={item.topic} horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName={item.iconName} styles={{ root: { fontSize: 16, color: theme.palette.themePrimary } }} />
            <Stack.Item grow><Text>{item.topic}</Text></Stack.Item>
            <Stack.Item styles={{ root: { width: 150 } }}>
                <Duration
                    context={context}
                    parameters={{ value: { raw: item.minutes } }}
                    onNotifyOutputChanged={outputs => setMinutes(item.topic, typeof outputs.value === 'number' ? outputs.value : null)} />
            </Stack.Item>
        </Stack>)}
        <Stack horizontal horizontalAlign="space-between" styles={{ root: { paddingTop: 8, borderTop: `1px solid ${theme.semanticColors.bodyDivider}` } }}>
            <Text styles={{ root: { fontWeight: 600 } }}>Total</Text>
            <Text styles={{ root: { fontWeight: 600 } }}>{context.formatting.formatDuration(total)} ({total} minutes)</Text>
        </Stack>
    </Stack>
}
