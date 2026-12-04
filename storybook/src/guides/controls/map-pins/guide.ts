import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Pins and popups',
    lead: 'Pins and popups are slots that read the pin\'s record, so they can show anything it holds.',
    iconName: 'MapPin',
    imports: "import { DatasetControl, LeafletMap, Map, useMapRecord } from '@talxis/base-controls'",
    knowledge: ['map'],
    usedIn: ['Trip planner', 'Store openings'],
    sections: [
        {
            title: 'Popups of your own',
            text: 'Compose a popup from the map\'s parts: a status tag and an icon per field.',
            example: 'popups',
            demo: {
                steps: [
                    { say: 'Birmingham opens soon. Open its pin: the status is a coloured tag.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)', pause: 2500 },
                    { say: 'Glasgow is only planned. Each field has its own icon.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(5)', pause: 2500 },
                    { say: 'Glasgow is only planned. Each field has its own icon.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(5)', pause: 1000 },
                ],
            },
            suggestions: [
                'Add the city to the popup with a map pin icon',
                'Add a link in the popup footer that opens the store\'s website',
            ],
        },
        {
            title: 'Pins of your own',
            text: 'Pins drawn from the record: the colour is the status, a star marks a flagship.',
            example: 'pins',
            demo: {
                highlights: [{ target: 'text:Flagship, 500 m² or more', label: 'Drawn from the record' }],
                steps: [
                    { say: 'Green is open, blue opens soon, grey is planned, and a star marks a flagship.', do: 'show', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 2500 },
                    { say: 'Open the London star: 610 m² of floor space.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 2500 },
                    { say: 'Open the London star: 610 m² of floor space.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 1000 },
                ],
            },
            suggestions: [
                'Make the pins of planned stores grey and smaller',
                'Show the floor space as a number inside each pin',
            ],
        },
    ],
}
