import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { ClientSideGrid, DatasetControl, IDatasetControl, IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, IRecord, Operators, Type } from '@talxis/client-libraries'
import { createShipmentsProvider, DELAYED, SHIPMENT_COLUMNS } from './shipments'

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All shipments', default: true },
    { id: 'delayed', name: 'Delayed shipments' },
]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'delayed') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(DELAYED) }] })
    }
    return { columns: [{ name: 'reference' }, { name: 'customer' }, { name: 'status' }, { name: 'due' }] }
}

const DETAILS = SHIPMENT_COLUMNS.filter(column => !column.isPrimary)

const ShipmentDetails = (props: { shipment?: IRecord }) => {
    const { shipment } = props
    if (!shipment) {
        return <Text>Click a shipment to see its details.</Text>
    }
    return <Stack tokens={{ childrenGap: 4 }}>
        <Text variant='large'>{shipment.getFormattedValue('reference')}</Text>
        {DETAILS.map(column => <Text key={column.name}><b>{column.displayName}</b> {shipment.getFormattedValue(column.name)}</Text>)}
    </Stack>
}

const GridExample = () => {
    const [shipment, setShipment] = React.useState<IRecord>()

    //runs for every grid the control draws, and lets go of each one as it goes
    const onSetup = (control: IDatasetControl) => control.parts.observe('grid', grid =>
        grid.services.get('rows').events.addEventListener('onRowClicked', setShipment))

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Stack.Item grow styles={{ root: { flex: '1 1 420px', minWidth: 0 } }}>
            <DatasetControl onSetup={onSetup} onLoad={async () => ({ provider: createShipmentsProvider(), getViews: async () => VIEWS, getView })}>
                <DatasetControl.Header>
                    <DatasetControl.Header.Start>
                        <DatasetControl.ViewSwitcher />
                    </DatasetControl.Header.Start>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    <ClientSideGrid enableOptionSetColors maxVisibleRows={8} />
                </DatasetControl.Body>
            </DatasetControl>
        </Stack.Item>
        <Stack.Item styles={{ root: { flex: '1 1 200px' } }}>
            <ShipmentDetails shipment={shipment} />
        </Stack.Item>
    </Stack>
}
