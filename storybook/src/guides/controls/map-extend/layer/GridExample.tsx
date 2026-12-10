import React from 'react'
import { DatasetControl, ILeafletComponents, Map } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { loadStores } from './stores'
import { DeliveriesLayer } from './DeliveriesLayer'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => {
    const [showDeliveries, setShowDeliveries] = React.useState(true)

    const components: ILeafletComponents = {
        map: {
            onRender: props => <Map.Leaflet.Ui.Map.Container {...props}>
                {props.children}
                {showDeliveries && <DeliveriesLayer />}
            </Map.Leaflet.Ui.Map.Container>,
        },
    }

    return <div>
        <Toggle label="Today's deliveries" inlineLabel checked={showDeliveries} onChange={(_, checked) => setShowDeliveries(!!checked)} />
        <DatasetControl.Root onLoad={loadStores}>
            <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px' components={components} />
        </DatasetControl.Root>
    </div>
}
