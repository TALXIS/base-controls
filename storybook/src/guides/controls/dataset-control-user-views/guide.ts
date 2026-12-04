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
                steps: [
                    { say: 'Anna works the queue alone, so Assigned to tells her nothing. Edit the columns.', do: 'click', target: 'button[aria-label="Edit columns"]', pause: 900 },
                    { say: 'Remove Assigned to, then save.', do: 'click', target: '[data-column-name="assignee"] button[aria-label=Remove]', pause: 700 },
                    { say: 'Remove Assigned to, then save.', do: 'click', target: 'text:Save', pause: 1200 },
                    { say: 'To keep the layout for tomorrow, open the view menu.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 900 },
                    { say: 'Save as new view names it and lists it under My views.', do: 'show', target: 'text:Save as new view', pause: 1600 },
                    { say: 'Manage views renames and deletes the ones she has.', do: 'show', target: 'text:Manage views', pause: 1600 },
                    { say: 'Manage views renames and deletes the ones she has.', do: 'press', text: 'Escape', pause: 400 },
                ],
            },
            suggestions: ['Keep the views behind my own API instead of in the browser', 'Leave out Manage views'],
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
            title: 'Keep the search too',
            text: 'A saved view can keep the filter, search and sorting as well as its columns.',
            example: 'saved-search',
            demo: {
                steps: [
                    { say: 'Every month Ines plans who covers London. Search for it.', do: 'click', target: 'input[placeholder^="Search"]', pause: 200 },
                    { say: 'Every month Ines plans who covers London. Search for it.', do: 'type', text: 'London', pause: 200 },
                    { say: 'Every month Ines plans who covers London. Search for it.', do: 'press', text: 'Enter', pause: 1000 },
                    { say: 'Most holiday left first.', do: 'click', target: 'header:holiday', pause: 500 },
                    { say: 'Most holiday left first.', do: 'click', target: 'text:Sort larger to smaller', pause: 1200 },
                    { say: 'Rather than set this up each month, she saves it as a view.', do: 'click', target: 'button[class*="viewSwitcher"]', pause: 900 },
                    { say: 'Save as new view keeps the search and the order under a name.', do: 'show', target: 'text:Save as new view', pause: 2500 },
                    { say: 'Save as new view keeps the search and the order under a name.', do: 'press', text: 'Escape', pause: 600 },
                ],
            },
            suggestions: ['Keep the page size with the view too', 'Leave the search out of what a view keeps'],
        },
    ],
}
