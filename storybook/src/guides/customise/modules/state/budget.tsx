import React from 'react'
import { IEventSubscriber, IGridModule, useEventEmitter, useGridModule, usePcfContext, useRerender } from '@talxis/base-controls'
import { EventEmitter } from '@talxis/base-controls/data'
import { MessageBar, MessageBarType, ProgressIndicator, Stack } from '@fluentui/react'

export interface IBudgetEvents {
    /** Fires when an amount changes. */
    onSpentChanged: (spent: number) => void
}

/** What `useGridModule('budget')` returns. */
export interface IBudget {
    getSpent(): number
    getLimit(): number
    readonly events: IEventSubscriber<IBudgetEvents>
}

declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        budget: IBudget
    }
}

export interface IBudgetParameters {
    limit: number
    /** The column whose values are added up. */
    columnName: string
}

const BudgetBar = () => {
    const budget = useGridModule('budget')
    const { formatting } = usePcfContext()
    const { rerender } = useRerender()
    useEventEmitter<IBudgetEvents>(budget.events, 'onSpentChanged', rerender)
    const spent = budget.getSpent()
    const limit = budget.getLimit()

    return <Stack tokens={{ childrenGap: 8, padding: '8px 16px' }}>
        <ProgressIndicator
            label='Team budget'
            description={`${formatting.formatCurrency(spent, 0)} of ${formatting.formatCurrency(limit, 0)}`}
            percentComplete={Math.min(spent / limit, 1)} />
        {spent > limit && <MessageBar messageBarType={MessageBarType.severeWarning}>
            Over budget by {formatting.formatCurrency(spent - limit, 0)}.
        </MessageBar>}
    </Stack>
}

/** Adds up a column against a limit and shows it in a bar under the rows. */
export const createBudgetModule = (parameters: IBudgetParameters): IGridModule<'budget'> => ({
    name: 'budget',
    onLoad: grid => {
        const provider = grid.services.get('provider')
        const events = new EventEmitter<IBudgetEvents>()
        const getSpent = () => provider.getRecords().reduce((sum, record) => sum + Number(record.getValue(parameters.columnName) ?? 0), 0)
        grid.services.get('surfaces').hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'budget', onRender: () => <BudgetBar /> })
        })
        //the provider outlives the grid
        grid.services.observe('gridApi', () => provider.addEventListener('onRecordColumnValueChanged', () => events.dispatchEvent('onSpentChanged', getSpent())))
        return { getSpent, getLimit: () => parameters.limit, events }
    },
})
