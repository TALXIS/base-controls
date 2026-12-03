import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Delivery days</Label>
        <MultiSelectOptionSet
            context={readOnlyContext}
            parameters={{
                value: { raw: [1, 4], attributes: { Options: DAYS } },
                EnableOptionSetColors: { raw: true },
            }} />
    </Stack>
}
