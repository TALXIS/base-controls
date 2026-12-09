import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Views, search and paging',
    lead: 'Views, a search box and paging decide which records the user sees.',
    iconName: 'Filter',
    imports: "import { Grid, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'data-providers', 'state-and-layout'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Views to switch between',
            text: 'Each view brings its own filter and columns.',
            example: 'views',
            demo: {
                steps: [
                    { say: 'A support lead starts the day: what is urgent?', do: 'click', target: 'text:Open tickets', pause: 700 },
                    { say: 'A support lead starts the day: what is urgent?', do: 'click', target: 'text:High priority', pause: 1300 },
                    { say: 'Only the urgent tickets still open, and an Opened column to see how long they wait.', do: 'show', target: 'header:opened', pause: 1800 },
                    { say: 'Then a look at what the team closed.', do: 'click', target: 'text:High priority', pause: 700 },
                    { say: 'Then a look at what the team closed.', do: 'click', target: '[role=menuitem][aria-posinset="3"]', pause: 1300 },
                    { say: 'Resolved tickets, with the customer back and no status to read.', do: 'show', target: 'header:customer', pause: 1800 },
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
                    { say: 'Out of pens? Search the stock for pen.', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Out of pens? Search the stock for pen.', do: 'type', text: 'pen', pause: 200 },
                    { say: 'Out of pens? Search the stock for pen.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Nothing: search matches the start of a name.', do: 'show', target: 'text:0 products match "pen"', pause: 1500 },
                    { say: 'A star in front searches inside the name: *pen.', do: 'type', text: '*pen', pause: 200 },
                    { say: 'A star in front searches inside the name: *pen.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'There it is: the black gel pen.', do: 'show', target: 'row:Gel pen, black', pause: 2000 },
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
                    { say: '64 orders, five a page. How far back do they go? Jump to the end.', do: 'click', target: 'button[aria-label="Last page"]', pause: 1500 },
                    { say: 'Thirteen pages is a lot of clicking. Open the page size.', do: 'click', target: 'text:61 - 64 of 64', pause: 900 },
                    { say: 'Show twenty a page.', do: 'click', target: '[role=menuitem][aria-posinset="3"]', pause: 1500 },
                    { say: 'Twenty a page: four pages instead of thirteen.', do: 'show', target: 'text:of 64', pause: 2000 },
                ],
            },
            suggestions: ['Start with 10 orders a page', 'Offer 50 orders a page as well'],
        },
    ],
}
