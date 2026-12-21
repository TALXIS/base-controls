import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Grid, createCellRangeSelectionModule, createClipboardModule, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createProductsProvider } from './products'

const SUPPLIER_UPDATE = [
    ['5.79', '380', '150', '2027-01-14'],
    ['3.45', '120', '60', 'tbc'],
    ['1.25', '1100', '400', '2027-01-21'],
].map(line => line.join('\t')).join('\n')

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProductsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DefaultButton iconProps={{ iconName: 'Copy' }} text="Copy the supplier's update" onClick={() => navigator.clipboard.writeText(SUPPLIER_UPDATE)} />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide
            enableOptionSetColors
            modules={[createEditingModule(), createCellRangeSelectionModule(), createClipboardModule()]}
        />
    </DatasetControl.Body>
</DatasetControl.Root>
