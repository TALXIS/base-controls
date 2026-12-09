import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, LabelsProvider, OptionSet, translateLabels, TWO_OPTIONS_LABELS, TwoOptions, usePcfContext } from '@talxis/base-controls'

const ENGLISH = 1
const CZECH = 2

const CZECH_YES_NO = translateLabels(TWO_OPTIONS_LABELS, {
    'twoOptions.yes': 'Ano',
    'twoOptions.no': 'Ne',
})

const GridExample = () => {
    const context = usePcfContext()
    const [language, setLanguage] = React.useState<number | null>(ENGLISH)
    const [hasParking, setHasParking] = React.useState(true)
    const parking = <Form.Ui.Cell label={language === CZECH ? 'Parkování' : 'Parking'}>
        <TwoOptions
            context={context}
            parameters={{ value: { raw: hasParking, attributes: { Options: [{ Value: 0, Label: '', Color: '' }, { Value: 1, Label: '', Color: '' }] } } }}
            onNotifyOutputChanged={outputs => setHasParking(!!outputs.value)} />
    </Form.Ui.Cell>
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Office in Brno' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Language'>
                <OptionSet
                    context={context}
                    parameters={{ value: { raw: language, attributes: { Options: [{ Value: ENGLISH, Label: 'English', Color: '' }, { Value: CZECH, Label: 'Čeština', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setLanguage(outputs.value ?? ENGLISH)} />
            </Form.Ui.Cell>
            {language === CZECH ? <LabelsProvider labels={CZECH_YES_NO}>{parking}</LabelsProvider> : parking}
        </Form.Ui.Section>
    </Stack>
}
