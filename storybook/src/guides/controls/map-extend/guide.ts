import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Extend it',
    lead: 'The map is built from parts you can reach: add to a pin by wrapping its default, and move the map from your own buttons through its viewport and the Leaflet map underneath.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, LeafletMap, MapUiMarkerComponents, useMap, useMapModule, useMapRecord, useMapRecords } from '@talxis/base-controls'",
    knowledge: ['map', 'extension-model'],
    usedIn: ['Trip planner', 'Store openings'],
    sections: [
        {
            title: 'Sales bubbles under the pins',
            text: 'The `marker.pin.onRender` slot draws the box each pin sits in. Call `MapUiMarkerComponents.onRender` with one more child, and the default pin stays as it is. The child reads the store with `useMapRecord`, so each bubble grows with the store\'s sales this year. Click a pin: its popup still works.',
            example: 'bubbles',
            suggestions: ['Colour the bubbles of stores with sales under 2 million red', 'Show the sales as a label beside each pin'],
        },
        {
            title: 'Move the map from your own buttons',
            text: 'Anything inside the map can use `useMap` and `useMapRecords`. These buttons fly the Leaflet map to a city, from `useMapModule(\'library\').getInstance()`, and Show all asks the viewport to fit every pin again.',
            example: 'jump',
            suggestions: ['Open the city\'s popup after flying to it', 'Sort the buttons by name'],
        },
    ],
}
