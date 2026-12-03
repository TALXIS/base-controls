import { ILeafletComponents, IMapUiMarkerPinProps, Map, Field, useDataProviderEvents, useMapRecord, useMapRecords } from '@talxis/base-controls'
import { Link } from '@fluentui/react'
import { CapitalDot, RegionPin } from './RegionPin'

//the pin's capital, and whether it is in the control's selection
const useCapital = () => {
    const capital = useMapRecord()
    //the control's provider; draws again when the selection or a value changes
    const provider = useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged'])
    const id = capital.getRecordId()
    const selectedIds = provider.getSelectedRecordIds()
    const isSelected = selectedIds.includes(id)
    const toggle = () => provider.setSelectedRecordIds(isSelected ? selectedIds.filter(selectedId => selectedId !== id) : [...selectedIds, id])
    return { capital, isSelected, toggle }
}

//dark while selected, otherwise in the colour of the capital's region
const TripPin = (props: IMapUiMarkerPinProps) => useCapital().isSelected ? <Map.Ui.MarkerPin {...props} color='#323130' /> : <RegionPin {...props} />

//the postcard, with the trip status as its tag and a link that selects the capital
const TripPostcard = () => {
    const { capital, isSelected, toggle } = useCapital()
    const largest = useMapRecords().reduce((a, b) => Number(a.getValue('population')) >= Number(b.getValue('population')) ? a : b, capital)
    const share = Number(capital.getValue('population')) / Number(largest.getValue('population')) * 100

    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='country' iconName='Flag' />
                <Field.Value label='In the EU since' iconName='Calendar'>{capital.getValue('euSince')}</Field.Value>
                <Field.Progress percent={share} text={`${Math.round(share)}% of ${largest.getFormattedValue('name')}`} />
            </Map.Popup.FieldList>
            <Link onClick={toggle}>{isSelected ? 'Deselect' : 'Select'}</Link>
        </Map.Popup.Body>
    </>
}

export const TRIP_COMPONENTS: ILeafletComponents = {
    marker: {
        pin: { onRenderPin: props => <TripPin {...props} />, onRenderDot: props => <CapitalDot {...props} /> },
        popup: { onRender: () => <TripPostcard /> },
    },
}
