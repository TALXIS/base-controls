import React from 'react'
import dayjs from 'dayjs'
import { DefaultButton } from '@fluentui/react'
import { Grid, createCellRangeSelectionModule, createClipboardModule, createEditingModule, DatasetControl } from '@talxis/frontend'
import { createProductsProvider } from './products'

const inDays = (days: number) => dayjs().add(days, 'day').format('M/D/YYYY')

//what a spreadsheet puts on the clipboard: tabs between cells, a line per row
const SUPPLIER_UPDATE = [
    ['$5.79', '380', inDays(8)],
    ['$3.45', '120', inDays(9)],
    ['$1.25', '1,100', inDays(15)],
].map(line => line.join('\t')).join('\n')

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProductsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DefaultButton iconProps={{ iconName: 'Copy' }} text="Copy the supplier's update" onClick={() => navigator.clipboard.writeText(SUPPLIER_UPDATE)} />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon enableRefresh={false} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide
            enableOptionSetColors
            modules={[createEditingModule(), createCellRangeSelectionModule(), createClipboardModule()]}
        />
    </DatasetControl.Body>
</DatasetControl.Root>
