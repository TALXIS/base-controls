import React from 'react'
import dayjs from 'dayjs'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [kickOff, setKickOff] = React.useState<Date | null>(new Date(2026, 2, 16, 9, 30))
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 380, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="Group" styles={{ root: { fontSize: 22, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.purple } }} />
            <Stack>
                <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Project kick-off</Text>
                <Text styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{kickOff ? dayjs(kickOff).format('dddd, HH:mm') : 'Not planned yet'}</Text>
            </Stack>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Starts at</Label>
            <DateTime
                context={context}
                parameters={{ value: { raw: kickOff, attributes: { Format: 'DateAndTime', Behavior: 1 } } }}
                onNotifyOutputChanged={outputs => setKickOff(outputs.value instanceof Date ? outputs.value : null)} />
        </Stack>
    </Stack>
}
