import React from 'react'
import { Field, IEventSubscriber, IGridModule, useEventEmitter, useGridModule, usePcfContext, useRerender, useTheme } from '@talxis/frontend'
import { EventEmitter } from '@talxis/frontend/data'
import { Stack, Text } from '@fluentui/react'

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

declare module '@talxis/frontend' {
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
    const { semanticColors } = useTheme()
    const { rerender } = useRerender()
    useEventEmitter<IBudgetEvents>(budget.events, 'onSpentChanged', rerender)
    const left = budget.getLimit() - budget.getSpent()
    const isOver = left < 0
    const amount = formatting.formatCurrency(Math.abs(left), 0)

    return <Stack tokens={{ childrenGap: 4, padding: '12px 16px' }}>
        <Text style={{ fontWeight: 600, color: isOver ? semanticColors.errorText : undefined }}>
            {isOver ? `Over budget by ${amount}` : `${amount} left in the team budget`}
        </Text>
        <Field.Progress
            percent={budget.getSpent() / budget.getLimit() * 100}
            text={`${formatting.formatCurrency(budget.getSpent(), 0)} of ${formatting.formatCurrency(budget.getLimit(), 0)}`}
            color={isOver ? semanticColors.errorIcon : undefined} />
    </Stack>
}

/** Adds up a column against a limit and shows it in a bar under the rows. */
export const createBudgetModule = (parameters: IBudgetParameters): IGridModule<'budget'> => ({
    name: 'budget',
    onLoad: grid => {
        const provider = grid.provider
        const events = new EventEmitter<IBudgetEvents>()
        const getSpent = () => provider.getRecords().reduce((sum, record) => sum + Number(record.getValue(parameters.columnName) ?? 0), 0)
        grid.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'budget', onRender: () => <BudgetBar /> })
        })
        //the provider outlives the grid
        grid.services.observe('gridApi', () => provider.addEventListener('onRecordColumnValueChanged', () => events.dispatchEvent('onSpentChanged', getSpent())))
        return { getSpent, getLimit: () => parameters.limit, events }
    },
})
