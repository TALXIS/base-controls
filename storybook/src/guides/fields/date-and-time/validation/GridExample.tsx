import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { DateTime, usePcfContext } from '@talxis/base-controls'

const START = new Date(2026, 2, 2)

const getEndError = (end: Date | null, isNotADate: boolean) => {
    if (isNotADate) {
        return 'Enter a date, such as 3/20/2026.'
    }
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
    const [isNotADate, setIsNotADate] = React.useState(false)
    const error = getEndError(end, isNotADate)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label required>Project end</Label>
        <DateTime
            context={context}
            parameters={{
                value: { raw: end, attributes: { Format: 'DateOnly', Behavior: 2 }, error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
            }}
            onNotifyOutputChanged={outputs => {
                //text that is not a date is reported as the text itself
                const reported: unknown = outputs.value
                setIsNotADate(typeof reported === 'string')
                setEnd(reported instanceof Date ? reported : null)
            }} />
        <Text>{error ? 'Not ready to save' : `Ready to save: ${end?.toDateString()}`}</Text>
    </Stack>
}
