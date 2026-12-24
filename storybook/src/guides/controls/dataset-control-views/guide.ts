import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Views, search and paging',
    lead: 'Views, a search box, filters and paging decide which records the user sees.',
    iconName: 'Filter',
    imports: "import { createUserQueriesModule, DatasetControl, Grid } from '@talxis/frontend'",
    knowledge: ['dataset-control', 'views', 'data', 'state'],
    usedIn: ['Support desk', 'Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Views to switch between',
            text: 'Each view brings its own filter and columns.',
            example: 'views',
            demo: {
                steps: [
                    { say: 'A support lead starts the day: what is urgent?', do: 'click', target: 'text:Open tickets', pause: 700 },
                    { say: 'A support lead starts the day: what is urgent?', do: 'click', target: 'text:High priority', pause: 1300 },
                    { say: 'Only the urgent ones, with a column that shows how long each has waited.', do: 'show', target: 'header:opened', pause: 1800 },
                    { say: 'Then a look at what the team closed.', do: 'click', target: 'text:High priority', pause: 700 },
                    { say: 'Then a look at what the team closed.', do: 'click', target: '[role=menuitem][aria-posinset="3"]', pause: 1300 },
                    { say: 'Every view has its own columns: here the customer is back.', do: 'show', target: 'header:customer', pause: 1800 },
                ],
            },
            suggestions: ['Add a view of the tickets assigned to Anna Novak', 'Open the High priority view first'],
        },
        {
            title: 'Views users save themselves',
            text: 'Users keep the columns, search and order they set up, in the browser or on your server.',
            example: 'saved-views',
            demo: {
                steps: [
                    { say: 'Who can cover London in August? Ines saved a view for that last year.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 900 },
                    { say: 'Who can cover London in August? Ines saved a view for that last year.', do: 'click', target: 'text:London cover', pause: 1300 },
                    { say: 'Her search is back, and her order: most days off left first.', do: 'show', target: 'header:holiday', pause: 2000 },
                    { say: 'They are all in London, so the Office column can go.', do: 'click', target: 'text:Edit columns', pause: 900 },
                    { say: 'They are all in London, so the Office column can go.', do: 'click', target: '[data-column-name="location"] button[aria-label=Remove]', pause: 500 },
                    { say: 'They are all in London, so the Office column can go.', do: 'click', target: 'text:Save', pause: 1200 },
                    { say: 'Save changes keeps it that way for next year.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 900 },
                    { say: 'Save changes keeps it that way for next year.', do: 'click', target: 'text:Save changes', pause: 1800 },
                ],
            },
            suggestions: ['Keep the views in the browser instead', 'Save the page size with a view too'],
        },
        {
            title: 'The view it opens on',
            text: 'Users mark a view as their default, and the list opens on it next time.',
            example: 'default-view',
            demo: {
                steps: [
                    { say: 'Paul runs the deliveries, yet the list opens on Sunday shops.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 700 },
                    { say: 'He picks With delivery…', do: 'click', target: '[role=menu] ul ul [role=menuitem][aria-posinset="3"]', pause: 1000 },
                    { say: '…and makes it his default.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 700 },
                    { say: '…and makes it his default.', do: 'click', target: 'text:Set as default', pause: 900 },
                    { say: 'Next morning he opens the list again.', do: 'click', target: 'text:Open the list again', pause: 1200 },
                    { say: 'It opens on With delivery, with no clicks to get there.', do: 'show', target: 'button[class*="viewSwitcher"]', pause: 2000 },
                ],
            },
            suggestions: ['Keep the default for each user on the server', 'Open All shops when nothing is chosen'],
        },
        {
            title: 'Search the list',
            text: 'One search box looks through the columns you name.',
            example: 'search',
            demo: {
                steps: [
                    { say: 'Who works in Prague? Type it in the one box.', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Who works in Prague? Type it in the one box.', do: 'type', text: 'Prague', pause: 200 },
                    { say: 'Who works in Prague? Type it in the one box.', do: 'press', text: 'Enter', pause: 1000 },
                    { say: 'Three people. The heading counts what is found.', do: 'show', target: 'text:3 people found', pause: 1600 },
                    { say: 'Any kind of developer? A star finds the word anywhere in the text.', do: 'type', text: '*developer', pause: 400 },
                    { say: 'Any kind of developer? A star finds the word anywhere in the text.', do: 'press', text: 'Enter', pause: 1400 },
                    { say: 'Frontend, backend and mobile, in three offices.', do: 'show', target: 'row:Mobile developer', pause: 2000 },
                ],
            },
            suggestions: ['Let the search box look through phone numbers too', 'Show the search box on the left'],
        },
        {
            title: 'Filters of your own',
            text: 'Put any control over the list, and hand the provider the filter it stands for.',
            example: 'filters',
            demo: {
                steps: [
                    { say: 'Month end: who still owes us money? Only the overdue invoices.', do: 'click', target: 'button[role=switch]', pause: 1600 },
                    { say: 'Call the big ones first: at least $5,000.', do: 'click', target: '.ms-Slider-slideBox', pause: 1800 },
                    { say: 'Two calls to make, for $14,100 together.', do: 'show', target: 'text:to collect', pause: 2200 },
                ],
            },
            suggestions: ['Add a dropdown for the account manager', 'Add a button that clears both filters'],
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
