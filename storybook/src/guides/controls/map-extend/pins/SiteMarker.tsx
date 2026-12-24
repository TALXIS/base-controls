import React from 'react'
import { Field, ILeafletComponents, Map, useMapRecord } from '@talxis/frontend'
import { getStatus, isLate } from './sites'

const SitePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => <Map.Ui.Marker.Pin {...props} color={getStatus(useMapRecord())?.Color} />

//turned back upright inside the turned pin
const SiteDot = (props: React.HTMLAttributes<HTMLDivElement>) => isLate(useMapRecord())
    ? <strong style={{ color: 'white', transform: 'rotate(45deg)' }}>!</strong>
    : <div {...props} />

const SitePopup = () => {
    const progress = Number(useMapRecord().getValue('progress'))
    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Ui.Popup.Body>
            <Field.Progress percent={progress} text={`${progress}%`} />
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='manager' iconName='Contact' />
                <Map.Popup.Field columnName='handover' iconName='Calendar' />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
    </>
}

export const SITE_MARKER: ILeafletComponents['marker'] = {
    pin: {
        onRenderPin: props => <SitePin {...props} />,
        onRenderDot: props => <SiteDot {...props} />,
    },
    popup: { onRender: () => <SitePopup /> },
}
