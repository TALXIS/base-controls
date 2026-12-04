import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Views, search and paging',
    lead: 'Views, a search box and paging decide which records the user sees.',
    iconName: 'Filter',
    imports: "import { DatasetControl, ClientSideGrid, IDatasetControlViewsStore } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'data-providers', 'state-and-layout'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Views to switch between',
            text: 'Each view brings its own filter and columns.',
            example: 'views',
            demo: {
                steps: [
                    { say: 'Open the view menu.', do: 'click', target: 'text:Open tickets', pause: 800 },
                    { say: 'Pick High priority.', do: 'click', target: 'text:High priority', pause: 1500 },
                    { say: 'Other rows, other columns.', do: 'show', target: 'header:opened', pause: 1800 },
                ],
            },
            suggestions: ['Add a view of the tickets assigned to Anna Novak', 'Open the High priority view first'],
        },
        {
            title: 'Search the list',
            text: 'The search box looks through the columns the provider names for search.',
            example: 'quick-find',
            demo: {
                steps: [
                    { say: 'A star searches inside the text: try *pen.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'A star searches inside the text: try *pen.', do: 'type', text: '*pen', pause: 300 },
                    { say: 'A star searches inside the text: try *pen.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'The gel pen is found, and the count follows.', do: 'show', target: 'text:matches "*pen"', pause: 2000 },
                ],
            },
            suggestions: ['Search the category too', 'Show the search box on the left'],
        },
        {
            title: 'Page through a long list',
            text: 'Pages load one at a time, and the user picks how many rows a page shows.',
            example: 'paging',
            demo: {
                steps: [
                    { say: 'Go to the next page.', do: 'click', target: 'button[aria-label="Next"]', pause: 1500 },
                    { say: 'Jump to the last page.', do: 'click', target: 'button[aria-label="Last page"]', pause: 1500 },
                    { say: 'Open the page size to show more orders a page.', do: 'click', target: 'text:61 - 64 of 64', pause: 2000 },
                    { say: 'Open the page size to show more orders a page.', do: 'press', text: 'Escape', pause: 500 },
                ],
            },
            suggestions: ['Start with 10 orders a page', 'Offer 50 orders a page as well'],
        },
    ],
}
