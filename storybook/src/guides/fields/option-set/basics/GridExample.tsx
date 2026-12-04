import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { OptionSet, usePcfContext } from '@talxis/base-controls'
import { DELIVERY, SHIPPING_METHODS } from './shipping'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [method, setMethod] = React.useState<number | null>(1)
    const delivery = method ? DELIVERY[method] : undefined
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 380, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge'>Checkout</Text>
        <Stack>
            <Label>Shipping</Label>
            <OptionSet
                context={context}
                parameters={{ value: { raw: method, attributes: { Options: SHIPPING_METHODS } } }}
                onNotifyOutputChanged={outputs => setMethod(outputs.value ?? null)} />
        </Stack>
        {delivery && <Stack horizontal horizontalAlign='space-between' verticalAlign='center' styles={{ root: { padding: 12, borderRadius: 6, background: theme.palette.neutralLighter } }}>
            <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <Icon iconName='DeliveryTruck' styles={{ root: { fontSize: 18, color: theme.palette.themePrimary } }} />
                <Text>{delivery.arrives}</Text>
            </Stack>
            <Text styles={{ root: { fontWeight: 600 } }}>{delivery.price}</Text>
        </Stack>}
    </Stack>
}
