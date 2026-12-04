import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Extend it',
    lead: 'Add to a pin, steer the map from your own buttons and draw layers of your own inside it.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, LeafletMap, LeafletUiComponents, MapUiMarkerComponents, useMap, useMapModule, useMapRecord, useMapRecords } from '@talxis/base-controls'",
    knowledge: ['map', 'extension-model'],
    usedIn: ['Trip planner', 'Store openings'],
    sections: [
        {
            title: 'Sales bubbles under pins',
            text: 'Add to the default pin: a bubble that grows with each store\'s sales.',
            example: 'bubbles',
            demo: {
                highlights: [{ target: '.leaflet-marker-icon', label: 'Bubble sized by sales' }],
                steps: [
                    { say: 'London sells most, so its bubble is the biggest.', do: 'show', target: '.leaflet-container' },
                    { say: 'The default pin is still there: its popup works.', do: 'click', target: '.leaflet-marker-icon', pause: 2500 },
                ],
            },
            suggestions: ['Colour the bubbles of stores with sales under 2 million red', 'Show the sales as a label beside each pin'],
        },
        {
            title: 'Your own buttons',
            text: 'Buttons of your own fly the map to a city or fit every pin again.',
            example: 'jump',
            demo: {
                highlights: [{ target: 'text:Show all', label: 'Fits every pin again' }],
                steps: [
                    { say: 'Fly to a city.', do: 'click', target: '.ms-Button--action', pause: 2500 },
                    { say: 'Show all fits every pin again.', do: 'click', target: 'text:Show all', pause: 2500 },
                ],
            },
            suggestions: ['Open the city\'s popup after flying to it', 'Sort the buttons by name'],
        },
        {
            title: 'A layer of your own',
            text: 'Draw a layer of your own inside the map: today\'s deliveries, sized by order.',
            example: 'layer',
            demo: {
                highlights: [{ target: 'path.leaflet-interactive', label: 'A delivery' }],
                steps: [
                    { say: 'Click a delivery for its order.', do: 'click', target: 'path.leaflet-interactive', pause: 2000 },
                    { say: 'Switch the layer off: the store pins stay.', do: 'click', target: 'button[role=switch]', pause: 1500 },
                    { say: 'And back on.', do: 'click', target: 'button[role=switch]', pause: 1500 },
                ],
            },
            suggestions: ['Colour the deliveries over £200 red', 'Draw a line from each delivery to its nearest store'],
        },
    ],
}
