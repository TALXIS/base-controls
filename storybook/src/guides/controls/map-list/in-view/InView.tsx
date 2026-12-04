import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { useBoundsRecords } from './useBoundsRecords'

export const InView = () => {
    const stores = useBoundsRecords()
    const sales = stores.reduce((sum, store) => sum + Number(store.getValue('sales')), 0)

    return <Stack tokens={{ childrenGap: 2, padding: '8px 0 0' }}>
        <Text variant='mediumPlus'>In view: {stores.length} {stores.length === 1 ? 'store' : 'stores'}, €{sales.toFixed(1)}m in sales</Text>
        <Text variant='small'>{stores.map(store => store.getFormattedValue('city')).join(', ') || 'Pan the map to a store'}</Text>
    </Stack>
}
