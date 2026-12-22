import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Map',
    lead: 'Shows records as pins on a map, each with a popup about its record.',
    iconName: 'MapPin',
    imports: "import { DatasetControl, Map } from '@talxis/frontend'\nimport 'leaflet/dist/leaflet.css'",
    knowledge: ['map', 'dataset-control', 'data'],
    usedIn: ['Service visits', 'Store openings'],
    sections: [
        {
            title: 'Records as pins',
            text: 'Every record with a latitude and longitude is a pin, and the map fits them all in view.',
            example: 'basics',
            demo: {
                steps: [
                    { say: 'A customer near Kraków wants to visit us. Open that office.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(7)', pause: 1200 },
                    { say: 'The address and the phone number, straight from the record.', do: 'show', target: '.leaflet-popup', pause: 2200 },
                    { say: 'The head office is Prague, with four times the people.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(1)', pause: 2400 },
                    { say: 'Click the pin again to close it.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(1)', pause: 1000 },
                ],
            },
            suggestions: ['Add an office in Zurich', 'Show the opening hours in each popup'],
        },
        {
            title: 'Search and views on a map',
            text: 'The same views and search box as over a list, and the map zooms to what is left.',
            example: 'search',
            demo: {
                steps: [
                    { say: 'Whom should sales visit before the contract runs out?', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 700 },
                    { say: 'Whom should sales visit before the contract runs out?', do: 'click', target: 'text:Contract ends soon', pause: 2000 },
                    { say: 'Which of them are Anna\'s? Search for her.', do: 'click', target: 'input[placeholder*="Search"]', pause: 200 },
                    { say: 'Which of them are Anna\'s? Search for her.', do: 'type', text: 'Anna', pause: 200 },
                    { say: 'Which of them are Anna\'s? Search for her.', do: 'press', text: 'Enter', pause: 2000 },
                    { say: 'Three customers, a drive apart. Open the one in Prague.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(1)', pause: 1000 },
                    { say: 'The contract with Contoso ends first. Anna starts there.', do: 'show', target: '.leaflet-popup', pause: 2200 },
                    { say: 'The contract with Contoso ends first. Anna starts there.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(1)', pause: 800 },
                ],
            },
            suggestions: ['Add a view of the contracts that end this year', 'Colour the pins by account manager'],
        },
        {
            title: 'A list beside the map',
            text: 'A grid beside the map shares its records, its search and its selection.',
            example: 'side-by-side',
            demo: {
                steps: [
                    { say: 'Two stores are picked, and their pins are red. Tick Cologne too.', do: 'click', target: 'cell:Cologne Schildergasse/__checkbox__virtual', pause: 1800 },
                    { say: 'Where is Ghent? Click its name, and the map flies there.', do: 'click', target: 'text:Ghent Veldstraat', pause: 2800 },
                    { say: 'One search filters the list and the pins.', do: 'click', target: 'input[placeholder*="Search"]', pause: 300 },
                    { say: 'One search filters the list and the pins.', do: 'type', text: 'Antwerp', pause: 300 },
                    { say: 'One search filters the list and the pins.', do: 'press', text: 'Enter', pause: 2400 },
                ],
            },
            suggestions: ['Fit the map to the selected stores when the selection changes', 'Show the total sales of the selected stores under the list'],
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
            text: 'Streets, dark or satellite: pass the address of any tile service.',
            example: 'tiles',
            demo: {
                steps: [
                    { say: 'Where exactly is Helsinki? Open its pin.', do: 'click', target: '.leaflet-marker-pane > .leaflet-marker-icon:nth-child(4)', pause: 1500 },
                    { say: 'See it from space.', do: 'click', target: 'text:Satellite', pause: 1800 },
                    { say: 'The same pins, now on photos from above.', do: 'show', target: '.leaflet-container', pause: 2200 },
                    { say: 'Back to the street map.', do: 'click', target: 'text:Streets', pause: 1800 },
                ],
            },
            suggestions: [
                'Add a topographic map to the choices',
                'Remember the chosen tiles for the next visit',
            ],
        },
    ],
}
