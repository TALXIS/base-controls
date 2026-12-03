import React from 'react'
import { IEventSubscriber, IGridModule, useEventEmitter, useGridModule, useGridService, useRerender } from '@talxis/base-controls'
import { EventEmitter } from '@talxis/client-libraries'
import { MessageBar, MessageBarType, PrimaryButton } from '@fluentui/react'

export interface IUnsavedDealsEvents {
    /** Fires when a deal gains or loses unsaved changes. */
    onCountChanged: (count: number) => void
}

/** What `useGridModule('unsavedDeals')` returns. */
export interface IUnsavedDeals {
    getCount(): number
    readonly events: IEventSubscriber<IUnsavedDealsEvents>
}

declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        unsavedDeals: IUnsavedDeals
    }
}

const UnsavedDealsBar = () => {
    const unsavedDeals = useGridModule('unsavedDeals')
    const provider = useGridService('provider')
    const { rerender } = useRerender()
    useEventEmitter<IUnsavedDealsEvents>(unsavedDeals.events, 'onCountChanged', rerender)
    const count = unsavedDeals.getCount()

    if (count === 0) {
        return <MessageBar>No unsaved changes.</MessageBar>
    }
    return <MessageBar messageBarType={MessageBarType.warning} isMultiline={false} actions={<PrimaryButton text='Save all' onClick={() => provider.save()} />}>
        {count === 1 ? '1 deal has unsaved changes.' : `${count} deals have unsaved changes.`}
    </MessageBar>
}

/** Counts the deals with unsaved changes and shows the count in a bar under the rows. */
export const createUnsavedDealsModule = (): IGridModule<'unsavedDeals'> => ({
    name: 'unsavedDeals',
    onLoad: grid => {
        const provider = grid.services.get('provider')
        const events = new EventEmitter<IUnsavedDealsEvents>()
        const getCount = () => provider.getDirtyRecordIds().length
        const notify = () => events.dispatchEvent('onCountChanged', getCount())
        grid.services.get('surfaces').hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'unsavedDeals', onRender: () => <UnsavedDealsBar /> })
        })
        //the provider outlives the grid, so stop listening as the grid goes
        grid.services.observe('gridApi', () => {
            const removers = [
                provider.addEventListener('onRecordColumnValueChanged', notify),
                provider.addEventListener('onAfterRecordSaved', notify),
            ]
            return () => removers.forEach(remove => remove())
        })
        return { getCount, events }
    },
})
