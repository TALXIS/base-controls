import React from 'react'
import { Link } from '@fluentui/react'
import { ILeafletComponents, Map, useDataProviderEvents, useMapRecord } from '@talxis/frontend'
import { DONE, STATUSES } from './visits'

//redraws a pin and its popup when any control changes a visit
const useVisitStatus = () => {
    useDataProviderEvents(['onRecordColumnValueChanged'])
    return Number(useMapRecord().getValue('status'))
}

const VisitPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
    const status = useVisitStatus()
    return <Map.Ui.Marker.Pin {...props} color={STATUSES.find(option => option.Value === status)?.Color} />
}

const VisitPopup = () => {
    const visit = useMapRecord()
    const status = useVisitStatus()

    const finish = () => {
        visit.setValue('status', DONE)
        visit.save()
    }

    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Ui.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='time' iconName='Clock' />
                <Map.Popup.Field columnName='technician' iconName='Contact' />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
        <Map.Ui.Popup.Footer>
            <Map.Ui.Popup.Footer.End>
                <Link disabled={status === DONE} onClick={finish}>Mark as done</Link>
            </Map.Ui.Popup.Footer.End>
        </Map.Ui.Popup.Footer>
    </>
}

export const VISIT_MARKER: ILeafletComponents['marker'] = {
    pin: { onRenderPin: props => <VisitPin {...props} /> },
    popup: { onRender: () => <VisitPopup /> },
}
