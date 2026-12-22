import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { usePcfContext } from '@talxis/frontend'
import { useBoundsRecords } from './useBoundsRecords'
import { CURRENCY } from './stores'

export const InView = () => {
    const stores = useBoundsRecords()
    const { formatting } = usePcfContext()
    const sales = stores.reduce((sum, store) => sum + Number(store.getValue('sales')), 0)

    return <Stack tokens={{ childrenGap: 2, padding: '8px 0 0' }}>
        <Text variant='large'>{formatting.formatCurrency(sales, 0, CURRENCY)} from {stores.length} {stores.length === 1 ? 'store' : 'stores'} in view</Text>
        <Text>{stores.map(store => store.getFormattedValue('city')).join(', ') || 'Pan the map to a store'}</Text>
    </Stack>
}
