import React from 'react'
import { Stack } from '@fluentui/react'
import { DateTime, FormUi, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [kickOff, setKickOff] = React.useState<Date | null>(new Date(2026, 2, 16, 9, 30))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Project kick-off">
            <FormUi.Cell id="starts" label="Starts at">
                <DateTime
                    context={context}
                    parameters={{ value: { raw: kickOff, attributes: { Format: 'DateAndTime', Behavior: 1 } } }}
                    onNotifyOutputChanged={outputs => setKickOff(outputs.value instanceof Date ? outputs.value : null)} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
