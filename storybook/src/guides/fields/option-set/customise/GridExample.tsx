import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { STAGES } from './stages'

const CLOSING_STAGES = ['4', '5']

const GridExample = () => {
    const context = usePcfContext()
    const [stage, setStage] = React.useState<number | null>(3)
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label>Stage</Label>
        <OptionSet
            context={context}
            parameters={{ value: { raw: stage, attributes: { Options: STAGES } } }}
            onNotifyOutputChanged={outputs => setStage(outputs.value ?? null)}
            onOverrideComponentProps={props => ({
                ...props,
                options: props.options.map(option => ({ ...option, disabled: CLOSING_STAGES.includes(String(option.key)) })),
            })} />
        <Text>Won and Lost are set when the deal is closed.</Text>
    </Stack>
}
