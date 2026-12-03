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
            title: 'What a pin shows when clicked',
            text: 'Compose the popup from `Map.Popup` parts in the `marker.popup.onRender` slot. The header shows the store\'s status as a coloured tag, and each field picks its own icon.',
            example: 'popups',
            suggestions: [
                'Add the city to the popup with a map pin icon',
                'Add a link in the popup footer that opens the store\'s website',
            ],
        },
        {
            title: 'Pins of your own',
            text: 'The `marker.pin` slots draw each pin and can read its record with `useMapRecord`. Here the colour shows the store\'s status, and a star marks the flagship stores. Anything you put inside the map, such as the legend, shows under it.',
            example: 'pins',
            suggestions: [
                'Make the pins of planned stores grey and smaller',
                'Show the floor space as a number inside each pin',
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
