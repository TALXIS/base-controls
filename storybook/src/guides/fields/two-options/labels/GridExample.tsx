import React from 'react'
import { Label, Pivot, PivotItem, Stack, useTheme } from '@fluentui/react'
import { LabelsProvider, translateLabels, TWO_OPTIONS_LABELS, TwoOptions, usePcfContext } from '@talxis/base-controls'

const CZECH_YES_NO = translateLabels(TWO_OPTIONS_LABELS, {
    'twoOptions.yes': 'Ano',
    'twoOptions.no': 'Ne',
})

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [language, setLanguage] = React.useState('en')
    const [hasParking, setHasParking] = React.useState(true)
    const field = <Stack horizontal verticalAlign='center' horizontalAlign='space-between'>
        <Label>{language === 'cs' ? 'Parkování' : 'Parking'}</Label>
        <TwoOptions
            context={context}
            parameters={{ value: { raw: hasParking, attributes: { Options: [{ Value: 0, Label: '', Color: '' }, { Value: 1, Label: '', Color: '' }] } } }}
            onNotifyOutputChanged={outputs => setHasParking(!!outputs.value)} />
    </Stack>
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 380, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Pivot selectedKey={language} onLinkClick={item => setLanguage(item?.props.itemKey ?? 'en')}>
            <PivotItem itemKey='en' headerText='English' />
            <PivotItem itemKey='cs' headerText='Čeština' />
        </Pivot>
        {language === 'cs' ? <LabelsProvider labels={CZECH_YES_NO}>{field}</LabelsProvider> : field}
    </Stack>
}
