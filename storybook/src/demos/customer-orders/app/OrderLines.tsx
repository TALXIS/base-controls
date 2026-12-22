import React from 'react'
import { Text } from '@fluentui/react'
import { createEditingModule, createRowSelectionModule, DatasetControl, Grid, useEventEmitter, useField } from '@talxis/frontend'
import type { IGrid, IGridComponents, IRibbonCommand } from '@talxis/frontend'
import type { IDataProvider, IDataProviderEventListeners } from '@talxis/frontend/data'

const gridModules = [createEditingModule(), createRowSelectionModule({ mode: 'multiple' })]

const gridComponents: IGridComponents = {
    overlays: { emptyState: { onRenderText: props => <span className={props.className}>No lines yet. Add the first one.</span> } },
}

//only the checkbox selects, so a click to edit does not
const selectByCheckbox = (grid: IGrid) => {
    grid.hooks.agGridOptions.add(({ options }) => {
        if (typeof options.rowSelection === 'object') {
            options.rowSelection.enableClickSelection = false
        }
    })
}

//writes the sum of the lines into the order, which then has unsaved changes
const OrderTotal = (props: { lines: IDataProvider }) => {
    const { lines } = props
    const total = useField('total')
    const addUp = () => total?.setValue(lines.getRecords().reduce((sum, line) => sum + line.getValue('total'), 0))
    useEventEmitter<IDataProviderEventListeners>(lines, ['onRecordColumnValueChanged', 'onAfterRecordsDeleted'], addUp)
    return <Text variant='xLarge'>Order total <b>{total?.getFormattedValue()}</b></Text>
}

export const OrderLines = (props: { lines: IDataProvider }) => {
    const { lines } = props
    const gridRef = React.useRef<IGrid>()

    const addLine = () => {
        const line = lines.newRecord({ rawData: { quantity: 1, discount: 0 } })
        const gridApi = gridRef.current!.services.get('gridApi')
        gridApi.applyTransaction({ add: [line] })
        gridApi.startEditingCell({ rowIndex: gridApi.getDisplayedRowCount() - 1, colKey: 'product' })
    }

    const getCommands = (): IRibbonCommand[] => {
        const selectedIds = lines.getSelectedRecordIds()
        return [
            { id: 'add', label: 'Add line', icon: { name: 'Add' }, onExecute: addLine },
            ...(selectedIds.length > 0 ? [{ id: 'remove', label: 'Remove', icon: { name: 'Delete' }, onExecute: async () => { await lines.deleteRecords(selectedIds) } }] : []),
        ]
    }

    return <DatasetControl.Root onLoad={async () => ({ provider: lines })}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                {/* the form saves the lines */}
                <DatasetControl.Ribbon enableSave={false} enableDiscard={false} enableRefresh={false} onLoad={getCommands} />
            </DatasetControl.Header.Start>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={gridModules} components={gridComponents} onSetup={selectByCheckbox} onReady={grid => { gridRef.current = grid }} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.End>
                <OrderTotal lines={lines} />
            </DatasetControl.Footer.End>
        </DatasetControl.Footer>
    </DatasetControl.Root>
}
