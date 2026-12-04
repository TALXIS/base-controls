import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Layout of your own',
    lead: 'The control fits any width, and each view can draw its records its own way.',
    iconName: 'GridViewSmall',
    imports: "import { DatasetControl, useDatasetControl, useDataProviderEvents } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'state-and-layout', 'grid'],
    usedIn: ['Store openings', 'Trip planner'],
    sections: [
        {
            title: 'Fits a narrow screen',
            text: 'When the header runs out of room its parts turn into icons, your own buttons too.',
            example: 'narrow',
            demo: {
                highlights: [{ target: 'text:Width of the list in pixels', label: 'Drag to widen' }],
                steps: [
                    { say: 'At 420 pixels the commands are icons.', do: 'show', target: '.ms-Slider-thumb', pause: 1000 },
                    { say: 'Drag the list wider.', do: 'drag', target: '.ms-Slider-thumb', by: { x: 600, y: 0 }, pause: 1500 },
                    { say: 'With room to spare, the labels come back.', do: 'show', target: 'text:Export', pause: 1800 },
                ],
            },
            suggestions: ['Leave Edit columns out on narrow screens', 'Add a Print button beside Export'],
        },
        {
            title: 'A board for one view',
            text: 'A view carries data of your own, here which layout draws its records.',
            example: 'board',
            demo: {
                highlights: [{ target: 'text:Board by status', label: 'Each view picks a layout' }],
                steps: [
                    { say: 'Open the view menu.', do: 'click', target: 'text:Board by status', pause: 800 },
                    { say: 'Switch to All tickets.', do: 'click', target: 'text:All tickets', pause: 1500 },
                    { say: 'The same records, drawn as a grid.', do: 'show', target: 'header:title', pause: 1800 },
                ],
            },
            suggestions: ['Add a view that shows the tickets as a board by priority', 'Show the date each ticket was opened on its card'],
        },
    ],
}
