import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { STAGES } from './stages'

const GridExample = () => {
    const context = usePcfContext()
    const [stage, setStage] = React.useState<number | null>(2)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Stage</Label>
        <OptionSet
            context={context}
            parameters={{ value: { raw: stage, attributes: { Options: STAGES } } }}
            onNotifyOutputChanged={outputs => setStage(outputs.value ?? null)} />
        <Text>Reported value: {stage ?? 'empty'} ({STAGES.find(option => option.Value === stage)?.Label ?? 'no stage'})</Text>
    </Stack>
}
