import React from 'react'
import { Stack } from '@fluentui/react'
import { DateTime, FormUi, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <FormUi.Section label="Order 1042">
            <FormUi.Cell id="created" label="Created on">
                <DateTime
                    context={readOnlyContext}
                    parameters={{ value: { raw: new Date(2026, 0, 12, 14, 5), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
            </FormUi.Cell>
            <FormUi.Cell id="modified" label="Modified on">
                <DateTime
                    context={readOnlyContext}
                    parameters={{ value: { raw: new Date(2026, 1, 3, 8, 47), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
