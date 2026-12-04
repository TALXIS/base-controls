import { IMapUiMarkerComponents, IMapUiMarkerPinProps, Map, MapUiMarkerComponents, useDataProviderEvents, useMapRecord } from '@talxis/base-controls'
import { Icon, Stack, Text } from '@fluentui/react'
import { REGIONS, VISITED } from './data'

//redraws when the selection or a value changes
export const useCapital = () => {
    const capital = useMapRecord()
    const provider = useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged'])
    const id = capital.getRecordId()
    const selectedIds = provider.getSelectedRecordIds()
    const isSelected = selectedIds.includes(id)
    const isVisited = Number(capital.getValue('status')) === VISITED
    const toggle = () => provider.setSelectedRecordIds(isSelected ? selectedIds.filter(selectedId => selectedId !== id) : [...selectedIds, id])
    return { capital, isSelected, isVisited, toggle }
}

const getRegionColor = (region: unknown) => REGIONS.find(candidate => candidate.Value === Number(region))?.Color

//dark while selected, otherwise in the colour of the capital's region
const TripPin = (props: IMapUiMarkerPinProps) => {
    const { capital, isSelected } = useCapital()
    return <Map.Ui.MarkerPin {...props} color={isSelected ? '#323130' : getRegionColor(capital.getValue('region'))} />
}

//a tick in place of the dot once the capital is visited
const TripDot = (props: React.HTMLAttributes<HTMLDivElement>) => useCapital().isVisited
    //turned back upright inside the turned teardrop
    ? <Icon iconName='CheckMark' style={{ color: 'white', fontSize: 14, fontWeight: 600, transform: 'rotate(45deg)' }} />
    : MapUiMarkerComponents.onRenderDot(props)

//the capital's name shows on hover
const TripMarker = (props: React.HTMLAttributes<HTMLDivElement>) => MapUiMarkerComponents.onRender({ ...props, title: useMapRecord().getFormattedValue('name') ?? undefined })

//the pin's slots, for components.marker.pin
export const TRIP_PINS: Partial<IMapUiMarkerComponents> = {
    onRender: props => <TripMarker {...props} />,
    onRenderPin: props => <TripPin {...props} />,
    onRenderDot: props => <TripDot {...props} />,
}

export const PinLegend = () => <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 16 }}>
    {REGIONS.map(region => <Text key={region.Value} variant='small'>
        <Icon iconName='CircleFill' style={{ color: region.Color }} /> {region.Label}
    </Text>)}
    <Text variant='small'><Icon iconName='CheckMark' /> Visited</Text>
</Stack>
