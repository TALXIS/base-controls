import React from 'react'
import { DatasetControl } from '@talxis/frontend'
import { loadVans } from './vans'
import { LiveVans } from './LiveVans'

const GridExample = () => <DatasetControl.Root onLoad={loadVans}>
    <DatasetControl.Body>
        <LiveVans />
    </DatasetControl.Body>
</DatasetControl.Root>
