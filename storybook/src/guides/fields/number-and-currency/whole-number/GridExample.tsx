import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { Decimal, usePcfContext } from '@talxis/base-controls'

const TICKET_PRICE = 45

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [tickets, setTickets] = React.useState<number | null>(4)
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 360, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="Ticket" styles={{ root: { fontSize: 22, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.magentaDark } }} />
            <Stack>
                <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Jazz in the park</Text>
                <Text styles={{ root: { color: theme.semanticColors.bodySubtext } }}>Saturday, 7 pm</Text>
            </Stack>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Tickets</Label>
            <Decimal
                context={context}
                parameters={{
                    value: { raw: tickets, type: 'Whole.None' },
                    EnableSpinButton: { raw: true },
                }}
                onNotifyOutputChanged={outputs => setTickets(typeof outputs.value === 'number' ? outputs.value : null)} />
        </Stack>
        <Text variant="large">Total: {context.formatting.formatCurrency((tickets ?? 0) * TICKET_PRICE, 0)}</Text>
    </Stack>
}
