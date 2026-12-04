import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Map and list together',
    lead: 'The map draws the records of the `DatasetControl` around it, so anything else in that control works on the same records: a grid beside it, a search above it, a summary under it.',
    iconName: 'MapLayers',
    imports: "import { ClientSideGrid, DatasetControl, LeafletMap, useMapModule, useMapRecords } from '@talxis/base-controls'",
    knowledge: ['map', 'dataset-control', 'grid'],
    usedIn: ['Store openings', 'Trip planner'],
    sections: [
        {
            title: 'A list beside the map',
            text: 'A `ClientSideGrid` and a `LeafletMap` in one `DatasetControl` share its records and its selection. Tick two stores in the list: their pins turn red. Click a store\'s name: its `openRecord` hook flies the map there. Search for Antwerp: the list and the pins follow.',
            example: 'side-by-side',
            suggestions: ['Fit the map to the selected stores when the selection changes', 'Show the total sales of the selected stores under the list'],
        },
        {
            title: 'A summary of what is in view',
            text: 'The Leaflet map from `useMapModule(\'library\').getInstance()` tells you when it moves. The line under the map counts the stores in view and adds up their sales after every pan and zoom. Zoom in on the Netherlands, then drag the map south.',
            example: 'in-view',
            suggestions: ['List the managers of the stores in view', 'Show the store with the highest sales in view'],
        },
    ],
}
