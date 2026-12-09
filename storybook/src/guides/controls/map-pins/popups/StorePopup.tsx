import React from 'react'
import { Map } from '@talxis/base-controls'

export const StorePopup = () => <>
    <Map.Popup.Header statusColumnName='status' />
    <Map.Ui.Popup.Body>
        <Map.Popup.FieldList>
            <Map.Popup.Field columnName='manager' iconName='Contact' />
            <Map.Popup.Field columnName='openedon' iconName='Calendar' />
            <Map.Popup.Field columnName='sizesqm' iconName='Home' />
        </Map.Popup.FieldList>
    </Map.Ui.Popup.Body>
</>
