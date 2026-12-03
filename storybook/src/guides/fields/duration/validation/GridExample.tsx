import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { Duration, usePcfContext } from '@talxis/base-controls'

const MAX_MINUTES = 4 * 60

const getLengthError = (minutes: number | null, isNotADuration: boolean) => {
    if (isNotADuration) {
        return 'Enter a duration, such as 45 minutes or 2 hours.'
    }
    return minutes !== null && minutes > MAX_MINUTES ? 'A workshop lasts 4 hours at most.' : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(300)
    const [isNotADuration, setIsNotADuration] = React.useState(false)
    const error = getLengthError(minutes, isNotADuration)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Workshop length</Label>
        <Duration
            context={context}
            parameters={{
                value: { raw: minutes, error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
            }}
            onNotifyOutputChanged={outputs => {
                //text that is not a duration is reported as the text itself
                const reported: unknown = outputs.value
                setIsNotADuration(typeof reported === 'string')
                setMinutes(typeof reported === 'number' ? reported : null)
            }} />
        <Text>{error ? 'Not ready to save' : 'Ready to save'}</Text>
    </Stack>
}
