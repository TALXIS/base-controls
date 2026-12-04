import React from 'react'
import { Label, MessageBar, MessageBarType, Stack, Text, useTheme } from '@fluentui/react'
import { Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCarriers } from './carriers'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    describeTables()
    const [carrier, setCarrier] = React.useState<IRecordReference[]>([])
    const error = carrier.length ? undefined : 'Choose who delivers this shipment.'
    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: {
        maxWidth: 400, margin: 4, padding: 20, borderRadius: 8, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        <Text variant='xLarge'>Shipment SH-7781</Text>
        <MessageBar messageBarType={error ? MessageBarType.severeWarning : MessageBarType.success}>
            {error ? 'One field needs your attention.' : 'Ready to ship.'}
        </MessageBar>
        <Stack>
            <Label required>Carrier</Label>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: carrier, attributes: { Targets: ['account'], DisplayName: 'carriers' }, getAllViews: async () => [], error: !!error, errorMessage: error },
                    ShowErrorMessage: { raw: true },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchCarriers}
                onNotifyOutputChanged={outputs => setCarrier(outputs.value ?? [])} />
        </Stack>
    </Stack>
}
