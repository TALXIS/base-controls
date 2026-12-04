import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, Lookup, TextField, usePcfContext } from '@talxis/base-controls'
import { CUSTOMERS, describeTables, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [value, setValue] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-1001', name: 'Contoso Coffee' }])
    const customer = CUSTOMERS.find(candidate => candidate.id === value[0]?.id)
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='New order' layout={{ lg: 1 }}>
            <FormUi.Cell label='Customer'>
                <Lookup
                    context={context}
                    parameters={{
                        value: { raw: value, attributes: { Targets: ['account'], DisplayName: 'customers' }, getAllViews: async () => [] },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchCustomers}
                    onNotifyOutputChanged={outputs => setValue(outputs.value ?? [])} />
            </FormUi.Cell>
            <FormUi.Cell label='Ships to' id='ships-to'>
                <TextField context={readOnlyContext} parameters={{ value: { raw: customer?.city ?? null, type: 'SingleLine.Text' } }} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
