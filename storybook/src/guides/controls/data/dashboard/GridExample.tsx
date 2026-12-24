import React from 'react'
import { DatasetControl } from '@talxis/frontend'
import { loadDeals } from './deals'
import { SalesDashboard } from './SalesDashboard'

const GridExample = () => <DatasetControl.Root onLoad={loadDeals}>
    <DatasetControl.Body>
        <SalesDashboard />
    </DatasetControl.Body>
</DatasetControl.Root>
