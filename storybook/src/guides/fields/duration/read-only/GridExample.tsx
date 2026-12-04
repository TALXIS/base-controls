import React from 'react'
import { Stack } from '@fluentui/react'
import { Duration, FormUi, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Jan Kovář, timesheet for week 6">
            <FormUi.Cell id="logged" label="Café fit-out">
                <Duration context={readOnlyContext} parameters={{ value: { raw: 135 } }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
