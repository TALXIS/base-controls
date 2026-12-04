import React from 'react'
import { IEventSubscriber, IGridModule, useEventEmitter, useGridModule, usePcfContext, useRerender } from '@talxis/base-controls'
import { EventEmitter } from '@talxis/client-libraries'
import { Icon, ProgressIndicator, Stack, Text, useTheme } from '@fluentui/react'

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
    const theme = useTheme()
    const { rerender } = useRerender()
    useEventEmitter<IBudgetEvents>(budget.events, 'onSpentChanged', rerender)
    const spent = budget.getSpent()
    const isOver = spent > budget.getLimit()
    const color = isOver ? theme.palette.red : theme.palette.themePrimary

    return <Stack tokens={{ childrenGap: 4 }} style={{ padding: '12px 16px', borderTop: `1px solid ${theme.semanticColors.bodyDivider}` }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center'>
            <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <Icon iconName={isOver ? 'Warning' : 'Money'} style={{ color }} />
                <Text style={{ fontWeight: 600 }}>{isOver ? 'Over budget' : 'Team budget'}</Text>
            </Stack>
            <Text style={{ color }}>{formatting.formatCurrency(spent, 0)} of {formatting.formatCurrency(budget.getLimit(), 0)}</Text>
        </Stack>
        <ProgressIndicator percentComplete={Math.min(spent / budget.getLimit(), 1)} styles={{ progressBar: { background: color } }} />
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
