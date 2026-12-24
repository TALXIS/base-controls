import React from 'react'
import { DatasetControl } from '@talxis/frontend'
import { Board } from './Board'
import { loadJobs } from './jobs'

const GridExample = () => <DatasetControl.Root onLoad={loadJobs} height='400px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Board laneColumn='state' />
    </DatasetControl.Body>
</DatasetControl.Root>
