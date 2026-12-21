import React from 'react'
import { Form, Decimal, PcfContextProvider, TextField, usePcfContext } from '@talxis/base-controls'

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
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [weight, setWeight] = React.useState<number | null>(1250.5)
    return <Form.Ui.Section label="Shipment weight (kg)" cellLabelPosition="Top">
        {CULTURES.map(culture => <Form.Ui.Cell key={culture.culture} id={culture.culture} label={culture.name}>
            <PcfContextProvider userSettings={{ lcid: culture.lcid, formatInfoCultureName: culture.culture }}>
                <WeightField weight={weight} onChange={setWeight} />
            </PcfContextProvider>
        </Form.Ui.Cell>)}
        <Form.Ui.Cell id="you-get" label="You get">
            <TextField context={readOnlyContext} parameters={{ value: { raw: `${weight}`, type: 'SingleLine.Text' } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
