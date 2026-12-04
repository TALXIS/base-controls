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
                highlights: [{ target: 'row:Amsterdam Kalverstraat', label: 'Ticked: red pin' }],
                steps: [
                    { say: 'Two ticked stores, two red pins.', do: 'show', target: 'row:Antwerp Meir' },
                    { say: 'Tick Cologne: its pin turns red too.', do: 'click', target: 'cell:Cologne Schildergasse/__checkbox__virtual', pause: 1500 },
                    { say: 'Click a name: the map flies to the store.', do: 'click', target: 'text:Ghent Veldstraat', pause: 2500 },
                ],
            },
            suggestions: ['Fit the map to the selected stores when the selection changes', 'Show the total sales of the selected stores under the list'],
        },
        {
            title: 'A summary of the view',
            text: 'A summary under the map adds up the stores in view as you pan and zoom.',
            example: 'in-view',
            demo: {
                highlights: [{ target: 'text:In view: 7 stores, €19.5m in sales', label: 'Follows pan and zoom' }],
                steps: [
                    { say: 'Zoom in…', do: 'click', target: '.leaflet-control-zoom-in', pause: 1000 },
                    { say: 'Zoom in…', do: 'click', target: '.leaflet-control-zoom-in', pause: 1500 },
                    { say: 'Drag the map: the count and the sales follow.', do: 'drag', target: '.leaflet-container', by: { x: 0, y: -160 }, pause: 2500 },
                ],
            },
            suggestions: ['List the managers of the stores in view', 'Show the store with the highest sales in view'],
        },
    ],
}
