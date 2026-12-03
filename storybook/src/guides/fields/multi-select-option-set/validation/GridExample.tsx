import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

const MAX_DAYS = 3

const getDaysError = (days: number[] | null) => {
    if (!days?.length) {
        return 'Pick at least one delivery day.'
    }
    return days.length > MAX_DAYS ? `We deliver on ${MAX_DAYS} days a week at most.` : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [days, setDays] = React.useState<number[] | null>([1, 2, 3, 4])
    const error = getDaysError(days)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label required>Delivery days</Label>
        <MultiSelectOptionSet
            context={context}
            parameters={{
                value: { raw: days, attributes: { Options: DAYS }, error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
                EnableDeleteButton: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)} />
        <Text>{error ? 'Not ready to save' : 'Ready to save'}</Text>
    </Stack>
}
