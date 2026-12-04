import React from 'react'
import { Icon, Stack, Text, useTheme } from '@fluentui/react'
import { TwoOptions, usePcfContext } from '@talxis/base-controls'

const STORES = [
    { id: 'st-1', name: 'Harbour Street', city: 'Brighton' },
    { id: 'st-2', name: 'Old Market', city: 'Bristol' },
    { id: 'st-3', name: 'Castle Arcade', city: 'Cardiff' },
]

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [open, setOpen] = React.useState<Record<string, boolean>>({ 'st-1': true, 'st-2': true, 'st-3': false })
    return <Stack tokens={{ childrenGap: 4 }} styles={{ root: {
        maxWidth: 440, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge' styles={{ root: { marginBottom: 8 } }}>Stores today</Text>
        {STORES.map(store => <Stack key={store.id} horizontal verticalAlign='center' tokens={{ childrenGap: 12 }} styles={{ root: {
            padding: '8px 0', borderTop: `1px solid ${theme.semanticColors.bodyDivider}`,
        } }}>
            <Icon iconName='Shop' styles={{ root: { fontSize: 18, color: theme.palette.themePrimary } }} />
            <Stack grow>
                <Text styles={{ root: { fontWeight: 600 } }}>{store.name}</Text>
                <Text variant='small' styles={{ root: { color: theme.palette.neutralSecondary } }}>{store.city}</Text>
            </Stack>
            <Stack styles={{ root: { width: 130 } }}>
                <TwoOptions
                    context={context}
                    parameters={{
                        value: { raw: open[store.id], attributes: { Options: [{ Value: 0, Label: 'Closed', Color: '#d13438' }, { Value: 1, Label: 'Open', Color: '#107c10' }] } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setOpen({ ...open, [store.id]: !!outputs.value })} />
            </Stack>
        </Stack>)}
    </Stack>
}
