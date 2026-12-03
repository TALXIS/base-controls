import React from 'react'
import { Label, Stack } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { STAGES } from './stages'

const GridExample = () => {
    const context = usePcfContext()
    const [stage, setStage] = React.useState<number | null>(4)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Stage</Label>
        <OptionSet
            context={context}
            parameters={{
                value: { raw: stage, attributes: { Options: STAGES } },
                EnableOptionSetColors: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setStage(outputs.value ?? null)} />
    </Stack>
}
