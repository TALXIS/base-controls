import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Extend it',
    lead: 'The map is built from parts you can reach: draw your own layers inside the map by wrapping its default, and move the map from your own buttons through its viewport and the Leaflet map underneath.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, LeafletMap, LeafletUiComponents, useMap, useMapModule, useMapRecords } from '@talxis/base-controls'",
    knowledge: ['map', 'extension-model'],
    usedIn: ['Trip planner', 'Store openings'],
    sections: [
        {
            title: 'Your own layer on the map',
            text: 'The `map.onRender` slot draws the Leaflet map. Call `LeafletUiComponents.onRender` with one more child, and that child can read the pins with `useMapRecords`. Here a bubble under each store grows with its sales this year. Zoom in and out: the bubbles keep their size on screen.',
            example: 'bubbles',
            suggestions: ['Colour the bubbles of stores with sales under 2 million red', 'Show the sales as text next to each bubble'],
        },
        {
            title: 'Move the map from your own buttons',
            text: 'Anything inside the map can use `useMap` and `useMapRecords`. These buttons fly the Leaflet map to a city, from `useMapModule(\'library\').getInstance()`, and Show all asks the viewport to fit every pin again.',
            example: 'jump',
            suggestions: ['Open the city\'s popup after flying to it', 'Sort the buttons by name'],
        },
    ],
}
