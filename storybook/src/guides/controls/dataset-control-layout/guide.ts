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
                highlights: [{ target: 'button[aria-label="Export"]', label: 'Your button' }],
                steps: [
                    { say: 'At phone width the header is all icons. Tap the magnifier to search.', do: 'click', target: 'button[aria-label="Search records..."]', pause: 900 },
                    { say: 'The search box takes the whole row while you type.', do: 'type', text: 'Contoso', pause: 200 },
                    { say: 'The search box takes the whole row while you type.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Done: the icons come back, and a dot on the magnifier says a search is on.', do: 'click', target: '.ms-Slider-thumb', pause: 2000 },
                    { say: 'Now give the list a desktop width.', do: 'drag', target: '.ms-Slider-thumb', by: { x: 600, y: 0 }, pause: 1200 },
                    { say: 'With room to spare, every part has its label, your Export too.', do: 'show', target: 'text:Export', pause: 2000 },
                ],
            },
            suggestions: ['Leave Edit columns out on narrow screens', 'Add a Print button beside Export'],
        },
        {
            title: 'A board for one view',
            text: 'A view carries data of your own, here which layout draws its records.',
            example: 'board',
            demo: {
                steps: [
                    { say: 'Monday stand-up: one lane per status, the most urgent on top.', do: 'show', target: 'text:Waiting on customer', pause: 1600 },
                    { say: 'Contoso is on the phone. Search the board.', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Contoso is on the phone. Search the board.', do: 'type', text: 'Contoso', pause: 200 },
                    { say: 'Contoso is on the phone. Search the board.', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'Two lanes are left: one new ticket, one in progress.', do: 'show', target: 'text:Two-factor codes arrive late', pause: 1600 },
                    { say: 'After the call, open the All tickets view.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 700 },
                    { say: 'After the call, open the All tickets view.', do: 'click', target: 'text:All tickets', pause: 1200 },
                    { say: 'That view draws every ticket as a grid, with the date each was opened.', do: 'show', target: 'header:opened', pause: 2000 },
                ],
            },
            suggestions: ['Add a view that shows the tickets as a board by priority', 'Show the date each ticket was opened on its card'],
        },
    ],
}
