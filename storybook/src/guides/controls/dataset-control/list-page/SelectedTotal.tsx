import React from 'react'
import { Text } from '@fluentui/react'
import { useDataProviderEvents } from '@talxis/frontend'

//a part of your own reads the same records
export const SelectedTotal = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    const selected = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id]).filter(Boolean)
    const total = selected.reduce((sum, request) => sum + Number(request.getValue('amount')), 0)
    return <Text>{selected.length} selected, {provider.getFormatting().formatCurrency(total)}</Text>
}
