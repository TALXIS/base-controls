import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Views your users save',
    lead: 'Users save views of their own and choose the view the list opens on.',
    iconName: 'SaveAs',
    imports: "import { DatasetControl, createLocalStorageUserQueriesModule } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'state-and-layout', 'data-providers'],
    usedIn: ['Store openings'],
    sections: [
        {
            title: 'Views users save',
            text: 'Users save the columns they set up as a view of their own, kept where you choose.',
            example: 'save',
            demo: {
                highlights: [{ target: 'text:Open tickets', label: 'My views live here' }],
                steps: [
                    { say: 'Open the view menu.', do: 'click', target: 'text:Open tickets', pause: 800 },
                    { say: 'Save as new view keeps the columns under My views.', do: 'show', target: 'text:Save as new view', pause: 1800 },
                    { say: 'Manage views renames and deletes them.', do: 'show', target: 'text:Manage views', pause: 1800 },
                    { say: 'Manage views renames and deletes them.', do: 'press', text: 'Escape', pause: 500 },
                ],
            },
            suggestions: ['Keep the views behind my own API instead of in the browser', 'Leave out Manage views'],
        },
        {
            title: 'The view it opens on',
            text: 'Users mark a view as their default, and the list opens on it next time.',
            example: 'default-view',
            demo: {
                highlights: [{ target: 'text:Open on Sunday', label: 'The default view' }],
                steps: [
                    { say: 'Open the view menu.', do: 'click', target: 'text:Open on Sunday', pause: 800 },
                    { say: 'Switch to With delivery.', do: 'click', target: 'text:With delivery', pause: 1500 },
                    { say: 'Open the menu again.', do: 'click', target: 'text:With delivery', pause: 800 },
                    { say: 'Make it the default for next time.', do: 'click', target: 'text:Set as default', pause: 1800 },
                ],
            },
            suggestions: ['Keep the default for each user on the server', 'Open All shops when nothing is chosen'],
        },
        {
            title: 'Keep the search too',
            text: 'A saved view can keep the filter, search and sorting as well as its columns.',
            example: 'saved-search',
            demo: {
                highlights: [{ target: 'input[placeholder^="Search"]', label: 'Saved with the view' }],
                steps: [
                    { say: 'Search for Prague.', do: 'click', target: 'input[placeholder^="Search"]', pause: 300 },
                    { say: 'Search for Prague.', do: 'type', text: 'Prague', pause: 300 },
                    { say: 'Search for Prague.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Open the view menu.', do: 'click', target: 'text:Everyone', pause: 800 },
                    { say: 'Save as new view keeps the search with it.', do: 'show', target: 'text:Save as new view', pause: 2000 },
                    { say: 'Save as new view keeps the search with it.', do: 'press', text: 'Escape', pause: 500 },
                ],
            },
            suggestions: ['Keep the page size with the view too', 'Leave the search out of what a view keeps'],
        },
    ],
}
