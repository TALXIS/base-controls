import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCarriers } from './carriers'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [carrier, setCarrier] = React.useState<IRecordReference[]>([])
    const error = carrier.length ? undefined : 'Choose who delivers this shipment.'
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Shipment SH-7781'>
            <FormUi.Cell label='Carrier' requiredLevel={REQUIRED}>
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
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
