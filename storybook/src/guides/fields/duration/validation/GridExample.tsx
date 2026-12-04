import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { Duration, TextField, usePcfContext } from '@talxis/base-controls'

const MAX_MINUTES = 4 * 60

const getLengthError = (minutes: number | string | null) => {
    if (typeof minutes === 'string') {
        return 'Enter a duration, such as 45 minutes or 2 hours.'
    }
    return minutes !== null && minutes > MAX_MINUTES ? 'A workshop lasts 4 hours at most.' : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [title, setTitle] = React.useState<string | null>('Latte art for beginners')
    const [minutes, setMinutes] = React.useState<number | string | null>(300)
    const error = getLengthError(minutes)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 400, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Workshop</Label>
            <TextField
                context={context}
                parameters={{ value: { raw: title, type: 'SingleLine.Text' } }}
                onNotifyOutputChanged={outputs => setTitle(outputs.value || null)} />
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Length</Label>
            <Duration
                context={context}
                parameters={{
                    value: { raw: typeof minutes === 'number' ? minutes : null, error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setMinutes(outputs.value ?? null)} />
        </Stack>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
            <Icon iconName={error ? 'StatusErrorFull' : 'CompletedSolid'} styles={{ root: { color: error ? theme.semanticColors.errorIcon : theme.semanticColors.successIcon } }} />
            <Text>{error ? 'Not ready to publish' : 'Ready to publish'}</Text>
        </Stack>
    </Stack>
}
