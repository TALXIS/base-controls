import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, TwoOptions, usePcfContext } from '@talxis/base-controls'
import { CERTIFICATES } from './certificates'

const GridExample = () => {
    const context = usePcfContext()
    const [certificates, setCertificates] = React.useState<number[] | null>([1, 3])
    const [isLocked, setIsLocked] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isLocked } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Fourth Coffee, audited supplier' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Certificates'>
                <MultiSelectOptionSet
                    context={lockedContext}
                    parameters={{
                        value: { raw: certificates, attributes: { Options: CERTIFICATES } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setCertificates(outputs.value ?? null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Locked'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isLocked, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsLocked(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
