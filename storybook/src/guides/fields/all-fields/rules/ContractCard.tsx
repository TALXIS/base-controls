import React from 'react'
import { DateTime, Decimal, Duration, Form, Lookup, MultiSelectOptionSet, OptionSet, TextField, TwoOptions, usePcfContext } from '@talxis/frontend'
import { BLENDS, IContract, IContractErrors, STATUSES } from './contract'
import { searchSuppliers } from './suppliers'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2
const SHOW_ERROR = { raw: true }

export interface IContractCardProps {
    contract: IContract
    errors: IContractErrors
    isReadOnly: boolean
    onChange: (changes: Partial<IContract>) => void
}

export const ContractCard = (props: IContractCardProps) => {
    const { contract, errors, onChange } = props
    const pcfContext = usePcfContext()
    //every field reads from its context whether it is read only
    const context = { ...pcfContext, mode: { ...pcfContext.mode, isControlDisabled: props.isReadOnly } }
    return <Form.Ui.Section label='Supply contract' cellLabelPosition='Top' layout={{ lg: 4 }}>
        <Form.Ui.Cell id='name' label='Contract' requiredLevel={REQUIRED}>
            <TextField
                context={context}
                parameters={{ value: { raw: contract.name, error: !!errors.name, errorMessage: errors.name }, ShowErrorMessage: SHOW_ERROR }}
                onNotifyOutputChanged={outputs => onChange({ name: outputs.value || null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='supplier' label='Supplier' requiredLevel={REQUIRED}>
            <Lookup
                context={context}
                parameters={{
                    value: {
                        raw: contract.supplier,
                        attributes: { Targets: ['account'], DisplayName: 'suppliers' },
                        getAllViews: async () => [],
                        error: !!errors.supplier,
                        errorMessage: errors.supplier,
                    },
                    ShowErrorMessage: SHOW_ERROR,
                    IsInlineNewEnabled: { raw: false },
                    EnableNavigation: { raw: false },
                }}
                onSearch={searchSuppliers}
                onNotifyOutputChanged={outputs => onChange({ supplier: outputs.value ?? [] })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='yearly-value' label='Yearly value' requiredLevel={REQUIRED}>
            <Decimal
                context={context}
                parameters={{
                    value: {
                        raw: contract.yearlyValue,
                        type: 'Currency',
                        formatted: typeof contract.yearlyValue === 'number' ? context.formatting.formatCurrency(contract.yearlyValue, 2, '€') : undefined,
                        error: !!errors.yearlyValue,
                        errorMessage: errors.yearlyValue,
                    },
                    ShowErrorMessage: SHOW_ERROR,
                }}
                onNotifyOutputChanged={outputs => onChange({ yearlyValue: outputs.value ?? null })} />
        </Form.Ui.Cell>
        <Form.Ui.Cell id='status' label='Status'>
            <OptionSet
                context={context}
                parameters={{ value: { raw: contract.status, attributes: { Options: STATUSES } }, EnableOptionSetColors: { raw: true } }}
                onNotifyOutputChanged={outputs => onChange({ status: outputs.value ?? null })} />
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
    </Form.Ui.Section>
}
