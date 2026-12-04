import React from 'react'
import { DatasetControl, ILeafletComponents, LeafletMap, LeafletUiComponents } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { loadStores } from './stores'
import { DeliveriesLayer } from './DeliveriesLayer'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => {
    const [showDeliveries, setShowDeliveries] = React.useState(true)

    const components: ILeafletComponents = {
        map: {
            onRender: props => LeafletUiComponents.onRender({ ...props, children: <>
                {props.children}
                {showDeliveries && <DeliveriesLayer />}
            </> }),
        },
    }

    return <div>
        <Toggle label="Today's deliveries" inlineLabel checked={showDeliveries} onChange={(_, checked) => setShowDeliveries(!!checked)} />
        <DatasetControl onLoad={loadStores}>
            <LeafletMap fieldMapping={FIELD_MAPPING} height='440px' components={components} />
        </DatasetControl>
    </div>
}
