import React from 'react'
import { Icon, Label, Stack, Text, useTheme } from '@fluentui/react'
import { TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [notes, setNotes] = React.useState<string | null>('Ring the bell at the back entrance.\nThe porter signs for parcels before 9 am.\nFragile: glassware inside.')
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { maxWidth: 480, padding: 20, borderRadius: 8, background: theme.semanticColors.bodyBackground, boxShadow: theme.effects.elevation8 } }}>
        <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 12 }}>
            <Icon iconName="DeliveryTruck" styles={{ root: { fontSize: 22, padding: 10, borderRadius: 8, color: theme.palette.white, background: theme.palette.tealDark } }} />
            <Stack>
                <Text variant="large" styles={{ root: { fontWeight: 600 } }}>Shipment SH-1042</Text>
                <Text styles={{ root: { color: theme.semanticColors.bodySubtext } }}>Brno to Vienna, 14 cartons</Text>
            </Stack>
        </Stack>
        <Stack tokens={{ childrenGap: 4 }}>
            <Label>Delivery notes</Label>
            <TextField
                context={context}
                parameters={{ value: { raw: notes, type: 'Multiple' } }}
                onNotifyOutputChanged={outputs => setNotes(outputs.value || null)}
                onOverrideComponentProps={props => ({ ...props, rows: 4 })} />
        </Stack>
    </Stack>
}
