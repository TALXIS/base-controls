import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Extend it',
    lead: 'Add to a pin, steer the map from your own buttons and draw layers of your own inside it.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, Map, useMap, useMapModule, useMapRecord, useMapRecords } from '@talxis/base-controls'",
    knowledge: ['map', 'extension-model'],
    usedIn: ['Trip planner'],
    sections: [
        {
            title: 'Sales bubbles under pins',
            text: 'Add to the default pin: a bubble that grows with each store\'s sales.',
            example: 'bubbles',
            demo: {
                steps: [
                    { say: 'London sells the most, so its bubble is the biggest. The pin under it still opens its popup.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 2500 },
                    { say: 'Cardiff sells the least: its bubble is the smallest.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(7)', pause: 2500 },
                    { say: 'Cardiff sells the least: its bubble is the smallest.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(7)', pause: 1000 },
                ],
            },
            suggestions: ['Colour the bubbles of stores with sales under 2 million red', 'Show the sales as a label beside each pin'],
        },
        {
            title: 'Your own buttons',
            text: 'Buttons of your own fly the map to a city or fit every pin again.',
            example: 'jump',
            demo: {
                steps: [
                    { say: 'Buttons of your own steer the map. Fly to Budapest.', do: 'click', target: 'text:Budapest', pause: 2800 },
                    { say: 'Then on to Warsaw.', do: 'click', target: 'text:Warsaw', pause: 2800 },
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
                highlights: [{ target: 'path.leaflet-interactive:nth-of-type(7)', label: 'The biggest order' }],
                steps: [
                    { say: 'Green circles are today\'s deliveries, sized by order. Open the biggest, near Leeds.', do: 'click', target: 'path.leaflet-interactive:nth-of-type(7)', pause: 2000 },
                    { say: 'The layer is part of the map: zoom in, and the circles stay on their streets.', do: 'click', target: '.leaflet-control-zoom-in', pause: 2000 },
                    { say: 'Switch the layer off: the deliveries go, the store pins stay.', do: 'click', target: 'button[role=switch]', pause: 1800 },
                    { say: 'And back on.', do: 'click', target: 'button[role=switch]', pause: 1800 },
                ],
            },
            suggestions: ['Colour the deliveries over £200 red', 'Draw a line from each delivery to its nearest store'],
        },
    ],
}
