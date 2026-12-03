import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const START = new Date(2026, 2, 2)

const getEndError = (end: Date | null) => {
    if (!end) {
        return 'Enter the day the project ends.'
    }
    if (end < START) {
        return `The project cannot end before it starts on ${START.toDateString()}.`
    }
    return undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [end, setEnd] = React.useState<Date | null>(new Date(2026, 1, 20))
    const error = getEndError(end)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label required>Project end</Label>
        <DateTime
            context={context}
            parameters={{
                value: { raw: end, attributes: { Format: 'DateOnly', Behavior: 2 }, error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setEnd(outputs.value instanceof Date ? outputs.value : null)} />
        <Text>{error ? 'Not ready to save' : `Ready to save: ${end?.toDateString()}`}</Text>
    </Stack>
}
