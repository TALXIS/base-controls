import React from 'react'
import { Label, Stack, Text, useTheme } from '@fluentui/react'
import { Decimal, PcfContextProvider, usePcfContext } from '@talxis/base-controls'

const CULTURES = [
    { name: 'English (US)', culture: 'en-US', lcid: 1033 },
    { name: 'German', culture: 'de-DE', lcid: 1031 },
    { name: 'Czech', culture: 'cs-CZ', lcid: 1029 },
]

interface IWeightFieldProps {
    weight: number | null
    onChange: (weight: number | null) => void
}

const WeightField = (props: IWeightFieldProps) => {
    const context = usePcfContext()
    return <Decimal
        context={context}
        parameters={{ value: { raw: props.weight, type: 'Decimal', attributes: { Precision: 2 } } }}
        onNotifyOutputChanged={outputs => props.onChange(typeof outputs.value === 'number' ? outputs.value : null)} />
}

const GridExample = () => {
    const theme = useTheme()
    const [weight, setWeight] = React.useState<number | null>(1250.5)
    return <Stack tokens={{ childrenGap: 16 }}>
        <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            {CULTURES.map(culture => <Stack key={culture.culture} tokens={{ childrenGap: 4 }} styles={{ root: { width: 200, padding: 16, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
                <Label>{culture.name}</Label>
                <PcfContextProvider userSettings={{ lcid: culture.lcid, formatInfoCultureName: culture.culture }}>
                    <WeightField weight={weight} onChange={setWeight} />
                </PcfContextProvider>
                <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{culture.culture}</Text>
            </Stack>)}
        </Stack>
        <Text>Shipment weight you get back: <code>{weight ?? 'null'}</code> kg</Text>
    </Stack>
}
