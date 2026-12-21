import { ILeafletComponents, Map, Field, useMapRecords, usePcfContext } from '@talxis/base-controls'
import { Link } from '@fluentui/react'
import { TRIP_PINS, useCapital } from './TripPin'

//the postcard: the trip status as its tag, the population next to the largest capital's
const TripPostcard = () => {
    const { capital, isSelected, toggle } = useCapital()
    const { formatting } = usePcfContext()
    const largest = useMapRecords().reduce((a, b) => Number(a.getValue('population')) >= Number(b.getValue('population')) ? a : b, capital)
    const share = Number(capital.getValue('population')) / Number(largest.getValue('population')) * 100

    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Ui.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='country' iconName='Flag' />
                {/* Field.Value: Map.Popup.Field would format 1958 as 1,958 */}
                <Field.Value label='In the EU since' iconName='Calendar'>{capital.getValue('euSince')}</Field.Value>
                <Map.Popup.Field columnName='population' iconName='People' />
                <Field.Progress percent={share} text={`${formatting.formatPercent(share / 100, 0)} of ${largest.getFormattedValue('name')}`} />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
        <Map.Ui.Popup.Footer>
            <Map.Ui.Popup.Footer.End>
                <Link onClick={toggle}>{isSelected ? 'Deselect' : 'Select'}</Link>
            </Map.Ui.Popup.Footer.End>
        </Map.Ui.Popup.Footer>
    </>
}

export const TRIP_COMPONENTS: ILeafletComponents = {
    marker: {
        pin: TRIP_PINS,
        popup: { onRender: () => <TripPostcard /> },
    },
}
