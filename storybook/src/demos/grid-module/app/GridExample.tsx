import { ClientSideGrid, createEditingModule, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, IGridModule, useGridModule, useGridService } from '@talxis/base-controls'
import { IRecord } from '@talxis/client-libraries'
import { MessageBar, PrimaryButton } from '@fluentui/react'
import { loadDeals } from './deals'
import { DealsRibbon } from './DealsRibbon'

const WON = 4
const LOST = 5

//a won or lost stage reads '4' or '5'
const isClosed = (deal: IRecord) => [WON, LOST].includes(Number(deal.getValue('stage')))

//locks won and lost deals against editing
const closedDealsModule: IGridModule<'closedDeals'> = {
    name: 'closedDeals',
    onLoad: grid => {
        //the editing module loads at the same time as this one
        grid.modules.observe('editing', editing => {
            editing.locks.hooks.row.add((result, { record }) => {
                if (isClosed(record)) {
                    result.isLocked = true
                }
            })
            editing.locks.hooks.cell.add((result, { record, columnName }) => {
                if (columnName === 'stage' && isClosed(record)) {
                    result.isLocked = false
                }
            })
        })
    },
}

//drawn inside the grid by the module below
const UnsavedChangesBar = () => {
    const unsavedChanges = useGridModule('unsavedChanges')
    const provider = useGridService('provider')
    const [count, setCount] = React.useState(unsavedChanges.getCount)

    React.useEffect(() => unsavedChanges.subscribe(setCount), [])

    if (count === 0) {
        return null
    }
    return <MessageBar isMultiline={false} actions={<PrimaryButton text='Save all' onClick={() => provider.save()} />}>
        {count === 1 ? '1 deal has unsaved changes.' : `${count} deals have unsaved changes.`}
    </MessageBar>
}

//counts the deals with unsaved changes and draws the bar
const unsavedChangesModule: IGridModule<'unsavedChanges'> = {
    name: 'unsavedChanges',
    onLoad: grid => {
        const provider = grid.services.get('provider')
        const listeners = new Set<(count: number) => void>()
        const getCount = () => provider.getDirtyRecordIds().length
        const notify = () => listeners.forEach(listener => listener(getCount()))
        //drawn inside the grid, after the rows
        grid.services.get('surfaces').hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'unsavedChanges', onRender: () => <UnsavedChangesBar /> })
        })
        //the provider outlives the grid
        grid.services.observe('gridApi', () => {
            const unsubscribes = [
                provider.addEventListener('onRecordColumnValueChanged', notify),
                provider.addEventListener('onAfterRecordSaved', notify),
            ]
            return () => unsubscribes.forEach(unsubscribe => unsubscribe())
        })
        //what useGridModule('unsavedChanges') returns
        return {
            getCount,
            subscribe: listener => {
                listeners.add(listener)
                return () => listeners.delete(listener)
            },
        }
    },
}

const GridExample = () => <DatasetControl onLoad={loadDeals} height='480px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DealsRibbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        {/* your modules go in beside the built-in ones */}
        <ClientSideGrid modules={[createRowSelectionModule({ mode: 'multiple' }), createEditingModule(), createSortingModule(), createFilteringModule(), closedDealsModule, unsavedChangesModule]} />
    </DatasetControl.Body>
</DatasetControl>
