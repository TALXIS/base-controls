import { useDataProviderEvents, useMapRecord } from '@talxis/base-controls'

//redraws the pin or popup when the selection changes
export const useVenue = () => {
    const venue = useMapRecord()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const id = venue.getRecordId()
    const selectedIds = provider.getSelectedRecordIds()
    const isSelected = selectedIds.includes(id)
    const toggle = () => provider.setSelectedRecordIds(isSelected ? selectedIds.filter(selectedId => selectedId !== id) : [...selectedIds, id])
    return { venue, isSelected, toggle }
}
