import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [area, setArea] = React.useState<number | null>(86.5)
    const [rent, setRent] = React.useState<number | null>(24)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="CityNext" styles={{ root: { fontSize: 22, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.blueMid } }} />
            <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Shop unit 4, Old Town</Text>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Floor area</Label>
            <Decimal
                context={context}
                parameters={{ value: { raw: area, type: 'Decimal', attributes: { Precision: 1 } } }}
                onNotifyOutputChanged={outputs => setArea(typeof outputs.value === 'number' ? outputs.value : null)}
                onOverrideComponentProps={props => ({ ...props, suffix: 'm²' })} />
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Rent</Label>
            <Decimal
                context={context}
                parameters={{ value: { raw: rent, type: 'Decimal', attributes: { Precision: 2 } } }}
                onNotifyOutputChanged={outputs => setRent(typeof outputs.value === 'number' ? outputs.value : null)}
                onOverrideComponentProps={props => ({ ...props, prefix: 'EUR', suffix: 'per m²' })} />
        </Stack>
        <Text variant="large">Monthly rent: {context.formatting.formatCurrency((area ?? 0) * (rent ?? 0), 2, '€')}</Text>
    </Stack>
}
