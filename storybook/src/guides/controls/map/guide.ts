import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Map',
    lead: 'Puts the records of a dataset control on a map as pins, each with a popup about its record.',
    iconName: 'MapPin',
    imports: "import { DatasetControl, LeafletMap } from '@talxis/base-controls'\nimport 'leaflet/dist/leaflet.css'",
    knowledge: ['map', 'dataset-control', 'data-providers'],
    usedIn: ['Trip planner', 'Store openings'],
    sections: [
        {
            title: 'Records as pins',
            text: 'Every record with a latitude and longitude is a pin, and the map fits them all in view.',
            example: 'basics',
            demo: {
                highlights: [{ target: '.leaflet-marker-icon', label: 'One pin per city' }],
                steps: [
                    { say: 'Six cities, six pins, all in view.', do: 'show', target: '.leaflet-container' },
                    { say: 'Click a pin: its popup lists the record\'s fields.', do: 'click', target: '.leaflet-marker-icon', pause: 2500 },
                ],
            },
            suggestions: [
                'Add Rome and Paris to the map',
                'Show the population of each city in its popup',
            ],
        },
        {
            title: 'Views and search move pins',
            text: 'The pins follow the view and the search, and the map fits whatever is left.',
            example: 'search',
            demo: {
                highlights: [{ target: 'text:All offices', label: 'Pick a region' }],
                steps: [
                    { say: 'Pick a region from the views.', do: 'click', target: 'text:All offices', pause: 800 },
                    { say: 'Only the North offices are left, and the map fits them.', do: 'click', target: 'text:North region', pause: 2000 },
                    { say: 'Search works the same way.', do: 'click', target: 'input[placeholder*="Search"]', pause: 300 },
                    { say: 'Search works the same way.', do: 'type', text: 'Oslo', pause: 300 },
                    { say: 'One office matches: the map zooms to it.', do: 'press', text: 'Enter', pause: 2500 },
                ],
            },
            suggestions: [
                'Add a view of the offices with more than 50 staff',
                'Show the total staff of the offices on the map',
            ],
        },
        {
            title: 'Pick records on the map',
            text: 'The map shares its selection, so a pin can add its venue to your list.',
            example: 'selection',
            demo: {
                highlights: [{ target: 'text:Roadshow: O2 universum', label: 'Picked on the map' }],
                steps: [
                    { say: 'Prague is on the roadshow, so its pin is red.', do: 'show', target: 'text:Roadshow: O2 universum' },
                    { say: 'Open another venue.', do: 'click', target: '.leaflet-marker-icon', pause: 1000 },
                    { say: 'Add it: its pin turns red and it joins the list.', do: 'click', target: 'text:Add to the roadshow', pause: 2500 },
                ],
            },
            suggestions: [
                'Show the total number of seats of the chosen venues',
                'Add every venue in Germany with one button',
            ],
        },
        {
            title: 'Tiles of your choice',
            text: 'Map tiles ignore the app theme, so pass dark ones when the page is dark.',
            example: 'tiles',
            demo: {
                highlights: [{ target: 'button[role=switch]', label: 'Dark or light tiles' }],
                steps: [
                    { say: 'Dark tiles from another provider.', do: 'show', target: '.leaflet-container' },
                    { say: 'Switch to OpenStreetMap\'s own light tiles.', do: 'click', target: 'button[role=switch]', pause: 2500 },
                ],
            },
            suggestions: [
                'Use the dark tiles only when the app theme is dark',
                'Switch to satellite imagery tiles',
            ],
        },
    ],
}
