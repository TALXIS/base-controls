import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createCellRangeSelectionModule, createClipboardModule, DatasetControl, IGrid, usePcfContext } from '@talxis/frontend'
import { createSalesProvider } from './sales'

const readSelectedAmounts = (grid: IGrid) => {
    const gridApi = grid.services.get('gridApi')
    return (gridApi.getCellRanges() ?? []).flatMap(range => {
        const [first, last] = [range.startRow!.rowIndex, range.endRow!.rowIndex].sort((a, b) => a - b)
        const stores = Array.from({ length: last - first + 1 }, (_, index) => gridApi.getDisplayedRowAtIndex(first + index)!.data!)
        return stores.flatMap(store => range.columns.map(column => Number(store.getValue(column.getColId()))))
    }).filter(amount => amount > 0)
}

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [amounts, setAmounts] = React.useState<number[]>([])
    const sum = amounts.reduce((total, amount) => total + amount, 0)

    const onReady = (grid: IGrid) => grid.services.get('gridApi').addEventListener('cellSelectionChanged', () => setAmounts(readSelectedAmounts(grid)))

    return <DatasetControl.Root onLoad={async () => ({ provider: createSalesProvider() })}>
        <DatasetControl.Body>
            <Grid.ClientSide onReady={onReady} modules={[createCellRangeSelectionModule(), createClipboardModule({ copyHeadersToClipboard: true })]} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <Text>Selected cells: {amounts.length}. Sum: {formatting.formatCurrency(sum, 0)}</Text>
            </DatasetControl.Footer.Start>
        </DatasetControl.Footer>
    </DatasetControl.Root>
}
