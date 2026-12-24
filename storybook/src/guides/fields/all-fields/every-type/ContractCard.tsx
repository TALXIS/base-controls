import React from 'react'
import { DateTime, Decimal, Duration, Form, Lookup, MultiSelectOptionSet, OptionSet, TextField, TwoOptions, usePcfContext } from '@talxis/frontend'
import { BLENDS, IContract, PRICE, STATUSES } from './contract'
import { searchSuppliers } from './suppliers'

export interface IContractCardProps {
    contract: IContract
    onChange: (changes: Partial<IContract>) => void
}

export const ContractCard = (props: IContractCardProps) => {
    const { contract, onChange } = props
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const yearlyValue = (contract.monthlyOrder ?? 0) * 12 * PRICE
    return <Form.Ui.Section label='Supply contract' cellLabelPosition='Top' layout={{ lg: 4 }}>
        <Form.Ui.Cell id='name' label='Contract'>
            <TextField
                context={context}
                parameters={{ value: { raw: contract.name } }}
                onNotifyOutputChanged={outputs => onChange({ name: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='supplier' label='Supplier'>
            <Lookup
                context={context}
                parameters={{
                    value: { raw: contract.supplier, attributes: { Targets: ['account'], DisplayName: 'suppliers' }, getAllViews: async () => [] },
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchSuppliers}
                onNotifyOutputChanged={outputs => onChange({ supplier: outputs.value ?? [] })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='email' label='Contact email'>
            <TextField
                context={context}
                parameters={{ value: { raw: contract.email, type: 'SingleLine.Email' } }}
                onNotifyOutputChanged={outputs => onChange({ email: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='status' label='Status'>
            <OptionSet
                context={context}
                parameters={{ value: { raw: contract.status, attributes: { Options: STATUSES } }, EnableOptionSetColors: { raw: true } }}
                onNotifyOutputChanged={outputs => onChange({ status: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='monthly-order' label='Monthly order (kg)'>
            <Decimal
                context={context}
                parameters={{ value: { raw: contract.monthlyOrder, type: 'Decimal', attributes: { Precision: 2 } } }}
                onNotifyOutputChanged={outputs => onChange({ monthlyOrder: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='yearly-value' label='Yearly value'>
            <Decimal
                context={readOnlyContext}
                parameters={{ value: { raw: yearlyValue, type: 'Currency', formatted: context.formatting.formatCurrency(yearlyValue, 2, '€') } }} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='shops' label='Shops served'>
            <Decimal
                context={context}
                parameters={{ value: { raw: contract.shops, type: 'Whole.None' }, EnableSpinButton: { raw: true } }}
                onNotifyOutputChanged={outputs => onChange({ shops: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='blends' label='Blends'>
            <MultiSelectOptionSet
                context={context}
                parameters={{ value: { raw: contract.blends, attributes: { Options: BLENDS } }, EnableOptionSetColors: { raw: true } }}
                onNotifyOutputChanged={outputs => onChange({ blends: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='starts-on' label='Starts on'>
            <DateTime
                context={context}
                parameters={{ value: { raw: contract.startsOn, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                onNotifyOutputChanged={outputs => onChange({ startsOn: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='first-delivery' label='First delivery'>
            <DateTime
                context={context}
                parameters={{ value: { raw: contract.firstDelivery, attributes: { Format: 'DateAndTime', Behavior: 1 } } }}
                onNotifyOutputChanged={outputs => onChange({ firstDelivery: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='unloading-time' label='Unloading time'>
            <Duration
                context={context}
                parameters={{ value: { raw: contract.unloadingTime } }}
                onNotifyOutputChanged={outputs => onChange({ unloadingTime: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='renews' label='Renews itself'>
            <TwoOptions
                context={context}
                parameters={{ value: { raw: contract.renews, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                onNotifyOutputChanged={outputs => onChange({ renews: !!outputs.value })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='notes' label='Notes' colspan={4}>
            <TextField
                context={context}
                parameters={{ value: { raw: contract.notes, type: 'Multiple' } }}
                onNotifyOutputChanged={outputs => onChange({ notes: outputs.value ?? null })} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
