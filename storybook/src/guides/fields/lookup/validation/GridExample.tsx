import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCarriers } from './carriers'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [carrier, setCarrier] = React.useState<IRecordReference[]>([])
    const error = carrier.length ? undefined : 'Choose who delivers this shipment.'
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Shipment SH-7781'>
            <Form.Ui.Cell label='Carrier' requiredLevel={REQUIRED}>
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
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
