import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Map',
    title: 'Pins and popups',
    lead: 'What each pin looks like and what it says when clicked. Both are slots that read the pin\'s record, so they can show anything the record holds.',
    iconName: 'MapPin',
    imports: "import { DatasetControl, LeafletMap, Map, useMapRecord } from '@talxis/base-controls'",
    knowledge: ['map'],
    usedIn: ['Trip planner', 'Store openings'],
    sections: [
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
    ],
}
