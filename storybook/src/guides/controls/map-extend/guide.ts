import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Extend it',
    lead: 'Pins and popups that tell you more, layers of your own, and plans that are not maps at all.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, Map, useMap, useMapModule, useMapRecord, useMapRecords } from '@talxis/frontend'",
    knowledge: ['map', 'extending', 'dataset-control'],
    usedIn: ['Service visits', 'Store openings'],
    sections: [
        {
            title: 'Pins and popups of your own',
            text: 'Each pin reads its record, so its colour, its sign and its popup say what matters.',
            example: 'pins',
            demo: {
                steps: [
                    { say: 'Seven building sites. One is red with a warning: what is wrong there?', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(2)', pause: 1400 },
                    { say: 'The clinic was due nine days ago, and it is 71% done. Tom knows why.', do: 'show', target: '.leaflet-popup', pause: 2800 },
                    { say: 'Castle Bridge is on time, with a month to go.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 2600 },
                    { say: 'Castle Bridge is on time, with a month to go.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)', pause: 800 },
                ],
            },
            suggestions: ['Show the progress as a number inside each pin', 'Add a link in the popup that calls the site manager'],
        },
        {
            title: 'Add up what is in view',
            text: 'Bubbles grow with the sales of each store, and a total follows the map as it moves.',
            example: 'in-view',
            demo: {
                steps: [
                    { say: 'Seven stores, \u20ac19,500,000. How much of it is Dutch?', do: 'click', target: '.leaflet-control-zoom-in', pause: 1600 },
                    { say: 'Drag the map until only the Dutch stores are left.', do: 'drag', target: '.leaflet-container', by: { x: 0, y: 200 }, pause: 1800 },
                    { say: 'The total follows: \u20ac8,500,000 from three stores.', do: 'show', target: 'text:in view', pause: 2400 },
                ],
            },
            suggestions: ['List the managers of the stores in view', 'Show the store with the highest sales in view'],
        },
        {
            title: 'A layer of your own',
            text: 'Draw anything among the pins: today\'s deliveries, each joined to its nearest store.',
            example: 'layer',
            demo: {
                steps: [
                    { say: 'The bigger the circle, the bigger the order. Open the biggest, near Leeds.', do: 'click', target: 'path.leaflet-interactive:nth-of-type(14)', pause: 2200 },
                    { say: 'Only the stores, please: switch the deliveries off.', do: 'click', target: 'button[role=switch]', pause: 1800 },
                    { say: 'And back on for the drivers.', do: 'click', target: 'button[role=switch]', pause: 1800 },
                ],
            },
            suggestions: ['Colour the deliveries over £200 red', 'Start each delivery from Manchester'],
        },
        {
            title: 'A floor plan',
            text: 'Draw the records on a plan of your own, and keep the popups, search and views.',
            example: 'floor-plan',
            demo: {
                steps: [
                    { say: 'Eight people need a room now. Lisbon is green and big enough.', do: 'click', target: 'text:Lisbon', pause: 1800 },
                    { say: 'It has a screen and a camera. Book it.', do: 'click', target: 'text:Book for an hour', pause: 1600 },
                    { say: 'Red for everybody else, and two rooms are left.', do: 'show', target: 'text:2 of 6 rooms free', pause: 2200 },
                ],
            },
            suggestions: ['Let a booking be cancelled', 'Add a search box for the name of a room'],
        },
    ],
}
