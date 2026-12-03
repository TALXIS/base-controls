import React from 'react'
import { ActionButton, Label, Stack, Text } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

const WEEKDAYS = [1, 2, 3, 4, 5]

const GridExample = () => {
    const context = usePcfContext()
    const [days, setDays] = React.useState<number[] | null>([6])
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Delivery days</Label>
        <MultiSelectOptionSet
            context={context}
            parameters={{ value: { raw: days, attributes: { Options: DAYS } } }}
            onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)}
            onOverrideComponentProps={props => ({
                ...props,
                onRenderLowerContent: () => <Stack horizontal>
                    <ActionButton iconProps={{ iconName: 'CalendarWorkWeek' }} onClick={() => setDays(WEEKDAYS)}>Weekdays</ActionButton>
                    <ActionButton iconProps={{ iconName: 'Clear' }} onClick={() => setDays(null)}>None</ActionButton>
                </Stack>,
            })} />
        <Text>Reported value: {days?.length ? `[${days.join(', ')}]` : 'empty'}</Text>
    </Stack>
}
