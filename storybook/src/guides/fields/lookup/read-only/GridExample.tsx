import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, TwoOptions, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, MANAGERS, searchManagers } from './people'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [approver, setApprover] = React.useState<IRecordReference[]>([MANAGERS[0]])
    const [isApproved, setIsApproved] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isApproved } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Expense claim EX-412' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Approved by'>
                <Lookup
                    context={lockedContext}
                    parameters={{
                        value: { raw: approver, attributes: { Targets: ['contact'], DisplayName: 'managers' }, getAllViews: async () => [] },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchManagers}
                    onNotifyOutputChanged={outputs => setApprover(outputs.value ?? [])} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Approved'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isApproved, attributes: { Options: [{ Value: 0, Label: 'Open', Color: '' }, { Value: 1, Label: 'Approved', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsApproved(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
