import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Map and list together',
    lead: 'Whatever else sits in the dataset control works on the same records as the map.',
    iconName: 'MapLayers',
    imports: "import { ClientSideGrid, DatasetControl, LeafletMap, useMapModule, useMapRecords } from '@talxis/base-controls'",
    knowledge: ['map', 'dataset-control', 'grid'],
    usedIn: ['Store openings', 'Trip planner'],
    sections: [
        {
            title: 'A list beside the map',
            text: 'A grid beside the map shares its records, its search and its selection.',
            example: 'side-by-side',
            demo: {
                steps: [
                    { say: 'Two stores are picked, and their pins are red. Tick Cologne too.', do: 'click', target: 'cell:Cologne Schildergasse/__checkbox__virtual', pause: 1800 },
                    { say: 'Click a name: the map flies there, and that store alone is picked.', do: 'click', target: 'text:Ghent Veldstraat', pause: 2500 },
                    { say: 'Search filters the list and the pins together.', do: 'click', target: 'input[placeholder*="Search"]', pause: 300 },
                    { say: 'Search filters the list and the pins together.', do: 'type', text: 'Antwerp', pause: 300 },
                    { say: 'Search filters the list and the pins together.', do: 'press', text: 'Enter', pause: 2500 },
                ],
            },
            suggestions: ['Fit the map to the selected stores when the selection changes', 'Show the total sales of the selected stores under the list'],
        },
        {
            title: 'A summary of the view',
            text: 'A summary under the map adds up the stores in view as you pan and zoom.',
            example: 'in-view',
            demo: {
                steps: [
                    { say: 'Seven stores in view. Zoom in and watch the summary under the map.', do: 'click', target: '.leaflet-control-zoom-in', pause: 1200 },
                    { say: 'Seven stores in view. Zoom in and watch the summary under the map.', do: 'click', target: '.leaflet-control-zoom-in', pause: 1800 },
                    { say: 'Drag the map south: the count and the sales follow.', do: 'drag', target: '.leaflet-container', by: { x: 0, y: -160 }, pause: 2500 },
                ],
            },
            suggestions: ['List the managers of the stores in view', 'Show the store with the highest sales in view'],
        },
    ],
}
