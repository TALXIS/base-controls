import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { usePcfContext } from '@talxis/base-controls'
import { useBoundsRecords } from './useBoundsRecords'
import { CURRENCY } from './stores'

export const InView = () => {
    const stores = useBoundsRecords()
    const { formatting } = usePcfContext()
    const sales = stores.reduce((sum, store) => sum + Number(store.getValue('sales')), 0)

    return <Stack tokens={{ childrenGap: 2, padding: '8px 0 0' }}>
        <Text variant='mediumPlus'>In view: {stores.length} {stores.length === 1 ? 'store' : 'stores'}, {formatting.formatCurrency(sales, 0, CURRENCY)} in sales</Text>
        <Text variant='small'>{stores.map(store => store.getFormattedValue('city')).join(', ') || 'Pan the map to a store'}</Text>
    </Stack>
}
