import { Map, useDataProviderEvents, useMapRecord } from '@talxis/frontend'
import { Text } from '@fluentui/react'
import { NOBODY_COLOUR, TECHNICIANS } from './visits'

/** The technician's colour, and which stop of their day the visit is. */
const useStop = () => {
    const visit = useMapRecord()
    //draws again when a visit is given to somebody
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordColumnValueChanged'])
    const technician = TECHNICIANS.find(candidate => candidate.Value === Number(visit.getValue('technician')))
    if (!technician) {
        return { color: NOBODY_COLOUR, text: '!' }
    }
    //the views sort the visits by time
    const day = provider.getRecords().filter(record => Number(record.getValue('technician')) === technician.Value)
    return { color: technician.Color, text: `${day.findIndex(record => record.getRecordId() === visit.getRecordId()) + 1}` }
}

const VisitPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => <Map.Ui.Marker.Pin {...props} color={useStop().color} />

//turned back upright inside the turned teardrop
const StopNumber = () => <Text style={{ color: 'white', fontWeight: 600, transform: 'rotate(45deg)' }}>{useStop().text}</Text>

//the customer's name shows on hover
const VisitMarker = (props: React.HTMLAttributes<HTMLDivElement>) => <div {...props} title={useMapRecord().getFormattedValue('customer') ?? undefined} />

//the pin's slots, for components.marker.pin
export const VISIT_PIN: React.ComponentProps<typeof Map.Ui.Marker>['components'] = {
    onRender: props => <VisitMarker {...props} />,
    onRenderPin: props => <VisitPin {...props} />,
    onRenderDot: () => <StopNumber />,
}
