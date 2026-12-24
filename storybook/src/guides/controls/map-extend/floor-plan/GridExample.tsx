import React from 'react'
import { DatasetControl, IMapModule, Map } from '@talxis/frontend'
import { loadRooms } from './rooms'
import { FloorPlan } from './FloorPlan'

//no map library to wait for: the floor plan is plain HTML
const FLOOR_PLAN: IMapModule = { name: 'library', onLoad: () => ({ getInstance: () => undefined }) }

const GridExample = () => <DatasetControl.Root onLoad={loadRooms}>
    <Map.Root fieldMapping={{ latitude: 'y', longitude: 'x' }} modules={[FLOOR_PLAN]}>
        <FloorPlan />
    </Map.Root>
</DatasetControl.Root>
