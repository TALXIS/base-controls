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
                highlights: [{ target: 'text:Open tickets', label: 'Pick a view' }],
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
                highlights: [{ target: 'text:matches "paper"', label: 'Opens searched' }],
                steps: [
                    { say: 'Search for pens instead.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'Search for pens instead.', do: 'type', text: 'pen', pause: 300 },
                    { say: 'Search for pens instead.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'The rows and the count follow.', do: 'show', target: 'text:matches "pen"', pause: 1800 },
                ],
            },
            suggestions: ['Search the category too', 'Show the search box on the left'],
        },
        {
            title: 'Page through a long list',
            text: 'Pages load one at a time, and the user picks how many rows a page shows.',
            example: 'paging',
            demo: {
                highlights: [{ target: 'text:SO-1001', label: '5 of 64 orders' }],
                steps: [
                    { say: 'Go to the next page.', do: 'click', target: '[data-icon-name="ChevronRight"]', pause: 1500 },
                    { say: 'Open the page size.', do: 'click', target: '.ms-Dropdown', pause: 800 },
                    { say: 'Show 20 orders a page.', do: 'click', target: 'text:20', pause: 1800 },
                ],
            },
            suggestions: ['Start with 10 orders a page', 'Offer 50 orders a page as well'],
        },
    ],
}
