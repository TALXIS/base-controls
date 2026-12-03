import React from 'react'
import { ProgressIndicator, Stack, Text } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, ICellRendererComponents, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const ProbabilityBar = (props: { probability: number }) => <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }} styles={{ root: { width: '100%' } }}>
    <ProgressIndicator percentComplete={props.probability / 100} barHeight={6} styles={{ root: { flexGrow: 1 } }} />
    <Text>{props.probability}%</Text>
</Stack>

//an empty probability keeps the default look
const probabilityCell: ICellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => {
            const probability = props.parameters.Record.raw.getValue('probability')
            return probability === null ? defaultRender(props) : <ProbabilityBar probability={Number(probability)} />
        },
    },
}

const onSetup = (grid: IGrid) => grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
    const probability = columnDefs.find(columnDef => columnDef.colId === 'probability')
    if (probability) {
        probability.cellRendererParams = { ...probability.cellRendererParams, components: probabilityCell }
    }
})

const GridExample = () => <DatasetControl onLoad={async () => ({ provider: createDealsProvider() })} height='420px'>
    <DatasetControl.Body>
        <ClientSideGrid enableOptionSetColors onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl>
