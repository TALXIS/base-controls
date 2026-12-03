import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { STAGES } from './stages'

const GridExample = () => {
    const context = usePcfContext()
    const [stage, setStage] = React.useState<number | null>(null)
    const error = stage === null ? 'Pick the stage this deal is in.' : undefined
    return <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
        <Label required>Stage</Label>
        <OptionSet
            context={context}
            parameters={{
                value: { raw: stage, attributes: { Options: STAGES }, error: !!error, errorMessage: error },
                ShowErrorMessage: { raw: true },
                EnableDeleteButton: { raw: true },
            }}
            onNotifyOutputChanged={outputs => setStage(outputs.value ?? null)} />
        <Text>{error ? 'Not ready to save' : 'Ready to save'}</Text>
    </Stack>
}
