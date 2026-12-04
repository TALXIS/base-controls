import React from 'react'
import { Stack } from '@fluentui/react'
import { Duration, FormUi, usePcfContext } from '@talxis/base-controls'

const SLOT_LENGTHS = [15, 30, 45, 60, 90, 120]

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(30)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Physiotherapy with Dr. Eva Horáková">
            <FormUi.Cell id="appointment" label="Appointment">
                <Duration
                    context={context}
                    parameters={{
                        value: { raw: minutes },
                        DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) },
                    }}
                    onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
