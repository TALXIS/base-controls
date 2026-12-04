import React from 'react'
import { IMapUiMarkerPinProps, Map, useDataProviderEvents, useMapRecord } from '@talxis/base-controls'

//redraws when the selection changes, in the list or anywhere else
export const SelectedPin = (props: IMapUiMarkerPinProps) => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const isSelected = provider.getSelectedRecordIds().includes(useMapRecord().getRecordId())
    return <Map.Ui.MarkerPin {...props} color={isSelected ? '#d13438' : undefined} />
}
