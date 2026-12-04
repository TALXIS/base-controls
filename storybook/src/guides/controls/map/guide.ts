import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Map',
    lead: 'Shows records as pins on a map, each with a popup about its record.',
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
                steps: [
                    { say: 'Six capitals, six pins, and the map fits them all. Click Berlin.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)', pause: 2200 },
                    { say: 'Its popup lists the record. Warsaw next: one popup at a time.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(4)', pause: 2200 },
                    { say: 'Click the pin again to close it.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(4)', pause: 1200 },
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
                steps: [
                    { say: 'Which offices are in the north? Pick the region from the views.', do: 'click', target: 'text:All offices', pause: 800 },
                    { say: 'Which offices are in the north? Pick the region from the views.', do: 'click', target: 'text:North region', pause: 2200 },
                    { say: 'Search inside it for Oslo: the map zooms to the one match.', do: 'click', target: 'input[placeholder*="Search"]', pause: 300 },
                    { say: 'Search inside it for Oslo: the map zooms to the one match.', do: 'type', text: 'Oslo', pause: 300 },
                    { say: 'Search inside it for Oslo: the map zooms to the one match.', do: 'press', text: 'Enter', pause: 2500 },
                    { say: 'Lisbon has no office, so the map keeps its view.', do: 'type', text: 'Lisbon', pause: 300 },
                    { say: 'Lisbon has no office, so the map keeps its view.', do: 'press', text: 'Enter', pause: 2500 },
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
                steps: [
                    { say: 'The roadshow starts in Prague. Open the Berlin venue.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(7)', pause: 1200 },
                    { say: 'Add it: its pin turns red and it joins the list below.', do: 'click', target: 'text:Add to the roadshow', pause: 2000 },
                    { say: 'Warsaw as well.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 1000 },
                    { say: 'Warsaw as well.', do: 'click', target: 'text:Add to the roadshow', pause: 2000 },
                    { say: 'Warsaw as well.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 1200 },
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
                steps: [
                    { say: 'These tiles are dark whatever the app theme. Switch to the light ones.', do: 'click', target: 'button[role=switch]', pause: 2500 },
                    { say: 'And back to dark.', do: 'click', target: 'button[role=switch]', pause: 2000 },
                ],
            },
            suggestions: [
                'Use the dark tiles only when the app theme is dark',
                'Switch to satellite imagery tiles',
            ],
        },
    ],
}
