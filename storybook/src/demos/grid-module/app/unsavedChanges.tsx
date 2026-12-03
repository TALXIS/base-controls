import { IGridModule, useEventEmitter, useGridModule, useGridService, useRerender } from '@talxis/base-controls'
import { EventEmitter } from '@talxis/client-libraries'
import { MessageBar, MessageBarType, PrimaryButton } from '@fluentui/react'
import { IUnsavedChangesEvents } from './types'

const UnsavedChangesBar = () => {
    const unsavedChanges = useGridModule('unsavedChanges')
    const provider = useGridService('provider')
    const { rerender } = useRerender()
    useEventEmitter<IUnsavedChangesEvents>(unsavedChanges.events, 'onCountChanged', rerender)
    const count = unsavedChanges.getCount()

    if (count === 0) {
        return <MessageBar>No unsaved changes.</MessageBar>
    }
    return <MessageBar messageBarType={MessageBarType.warning} isMultiline={false} actions={<PrimaryButton text='Save all' onClick={() => provider.save()} />}>
        {count === 1 ? '1 deal has unsaved changes.' : `${count} deals have unsaved changes.`}
    </MessageBar>
}

/** Counts the deals with unsaved changes and shows the count in a bar under the rows. */
export const unsavedChangesModule: IGridModule<'unsavedChanges'> = {
    name: 'unsavedChanges',
    onLoad: grid => {
        const provider = grid.services.get('provider')
        const events = new EventEmitter<IUnsavedChangesEvents>()
        const getCount = () => provider.getDirtyRecordIds().length
        const notify = () => events.dispatchEvent('onCountChanged', getCount())
        grid.services.get('surfaces').hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'unsavedChanges', onRender: () => <UnsavedChangesBar /> })
        })
        //the provider outlives the grid
        grid.services.observe('gridApi', () => {
            const removers = [
                provider.addEventListener('onRecordColumnValueChanged', notify),
                provider.addEventListener('onAfterRecordSaved', notify),
            ]
            return () => removers.forEach(remove => remove())
        })
        return { getCount, events }
    },
}
