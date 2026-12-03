import { ILeafletComponents, Map, Field, useMapRecords } from '@talxis/base-controls'
import { Link } from '@fluentui/react'
import { TRIP_PINS, useCapital } from './TripPin'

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
                {/* Field.Value: Map.Popup.Field would format 1958 as 1,958 */}
                <Field.Value label='In the EU since' iconName='Calendar'>{capital.getValue('euSince')}</Field.Value>
                <Field.Progress percent={share} text={`${Math.round(share)}% of ${largest.getFormattedValue('name')}`} />
            </Map.Popup.FieldList>
        </Map.Popup.Body>
        <Map.Popup.Footer>
            <Map.Popup.Footer.End>
                <Link onClick={toggle}>{isSelected ? 'Deselect' : 'Select'}</Link>
            </Map.Popup.Footer.End>
        </Map.Popup.Footer>
    </>
}

export const TRIP_COMPONENTS: ILeafletComponents = {
    marker: {
        pin: TRIP_PINS,
        popup: { onRender: () => <TripPostcard /> },
    },
}
