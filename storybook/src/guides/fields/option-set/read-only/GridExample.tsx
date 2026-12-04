import React from 'react'
import { Stack } from '@fluentui/react'
import { FormUi, OptionSet, TwoOptions, usePcfContext } from '@talxis/base-controls'
import { INVOICE_STATUSES } from './statuses'

const GridExample = () => {
    const context = usePcfContext()
    const [status, setStatus] = React.useState<number | null>(3)
    const [isLocked, setIsLocked] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isLocked } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <FormUi.Section label='Invoice INV-2041' layout={{ lg: 1 }}>
            <FormUi.Cell label='Status'>
                <OptionSet
                    context={lockedContext}
                    parameters={{
                        value: { raw: status, attributes: { Options: INVOICE_STATUSES } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setStatus(outputs.value ?? null)} />
            </FormUi.Cell>
            <FormUi.Cell label='Locked'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isLocked, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsLocked(!!outputs.value)} />
            </FormUi.Cell>
        </FormUi.Section>
    </Stack>
}
