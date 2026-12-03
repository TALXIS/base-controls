import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Map',
    lead: 'A map that shows the records of a `DatasetControl` as pins, placed by two columns that hold latitude and longitude. A click on a pin opens a popup about its record. Use it for stores, sites, customers or anything with an address.',
    iconName: 'MapPin',
    imports: "import { DatasetControl, LeafletMap } from '@talxis/base-controls'\nimport 'leaflet/dist/leaflet.css'",
    knowledge: ['map', 'dataset-control', 'data-providers'],
    usedIn: ['Trip planner', 'Store openings'],
    sections: [
        {
            title: 'Records as pins',
            text: 'Put `LeafletMap` inside a `DatasetControl` and name the latitude and longitude columns in `fieldMapping`. The map fits all pins in view. Click a pin to see the record\'s fields; columns marked `isHidden` stay out of the popup.',
            example: 'basics',
            suggestions: [
                'Add Rome and Paris to the map',
                'Show the population of each city in its popup',
            ],
        },
        {
            title: 'Views and search move the pins',
            text: 'The pins follow every load of the provider around the map. Pick a region in the view switcher or search for a city, and the map shows only those offices and fits them in view. The line under the map counts the pins with `useMapRecords`. Search for Rome, which has no office, to see an empty result.',
            example: 'search',
            suggestions: [
                'Add a view of the offices with more than 50 staff',
                'Show the total staff of the offices on the map',
            ],
        },
        {
            title: 'Pick records on the map',
            text: 'The map uses the selection of the data provider around it. Click a pin and choose Add to the roadshow: the pin turns red and the venue joins the list under the map.',
            example: 'selection',
            suggestions: [
                'Show the total number of seats of the chosen venues',
                'Add every venue in Germany with one button',
            ],
        },
        {
            title: 'Dark tiles',
            text: 'Map tiles do not follow the app\'s theme, so pass dark ones in `tileUrl` and `attribution`. To draw with Google Maps instead, use `GoogleMap` with your own Maps JavaScript API key in `apiKey`; it turns dark with the theme by itself.',
            example: 'tiles',
            suggestions: [
                'Use the dark tiles only when the app theme is dark',
                'Switch to satellite imagery tiles',
            ],
        },
    ],
}
