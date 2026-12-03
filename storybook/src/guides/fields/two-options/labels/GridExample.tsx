import React from 'react'
import { Label, Stack, Text } from '@fluentui/react'
import { LabelsProvider, translateLabels, TWO_OPTIONS_LABELS, TwoOptions, usePcfContext } from '@talxis/base-controls'

const CZECH_YES_NO = translateLabels(TWO_OPTIONS_LABELS, {
    'twoOptions.yes': 'Ano',
    'twoOptions.no': 'Ne',
})

const GridExample = () => {
    const context = usePcfContext()
    const [hasParking, setHasParking] = React.useState(false)
    return <LabelsProvider labels={CZECH_YES_NO}>
        <Stack tokens={{ childrenGap: 8 }} styles={{ root: { maxWidth: 360 } }}>
            <Label>Parkování</Label>
            <TwoOptions
                context={context}
                parameters={{
                    value: {
                        raw: hasParking,
                        attributes: { Options: [{ Value: 0, Label: '', Color: '' }, { Value: 1, Label: '', Color: '' }] },
                    },
                }}
                onNotifyOutputChanged={outputs => setHasParking(outputs.value ?? false)} />
            <Text>Reported value: {String(hasParking)}</Text>
        </Stack>
    </LabelsProvider>
}
