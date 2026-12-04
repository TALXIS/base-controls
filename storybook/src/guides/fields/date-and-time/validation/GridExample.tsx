import React from 'react'
import dayjs from 'dayjs'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const getEndError = (start: Date | null, end: Date | null) => {
    if (!end) {
        return 'Enter the day the phase ends.'
    }
    if (start && end < start) {
        return 'The phase cannot end before it starts.'
    }
    return undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [start, setStart] = React.useState<Date | null>(new Date(2026, 2, 2))
    const [end, setEnd] = React.useState<Date | null>(new Date(2026, 1, 20))
    const error = getEndError(start, end)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 440, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Fit-out phase</Text>
        <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
            <Stack tokens={{ childrenGap: 4 }} styles={{ root: { width: 190 } }}>
                <Label>Start</Label>
                <DateTime
                    context={context}
                    parameters={{ value: { raw: start, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                    onNotifyOutputChanged={outputs => setStart(outputs.value instanceof Date ? outputs.value : null)} />
            </Stack>
            <Stack tokens={{ childrenGap: 4 }} styles={{ root: { width: 190 } }}>
                <Label required>End</Label>
                <DateTime
                    context={context}
                    parameters={{
                        value: { raw: end, attributes: { Format: 'DateOnly', Behavior: 2 }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setEnd(outputs.value instanceof Date ? outputs.value : null)} />
            </Stack>
        </Stack>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
            <Icon iconName={error ? 'StatusErrorFull' : 'CompletedSolid'} styles={{ root: { color: error ? theme.semanticColors.errorIcon : theme.semanticColors.successIcon } }} />
            <Text>{error ? 'Not ready to save' : `${dayjs(end).diff(start, 'day') + 1} days, ready to save`}</Text>
        </Stack>
    </Stack>
}
