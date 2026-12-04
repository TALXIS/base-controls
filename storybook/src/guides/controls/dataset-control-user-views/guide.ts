import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Views your users save',
    lead: 'Users can keep the columns, search and sorting they set up as views of their own, rename and delete them, and choose the view the list opens on. The views can live in the browser, in Dataverse or behind your own API.',
    iconName: 'SaveAs',
    imports: "import { DatasetControl, createLocalStorageUserQueriesModule } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'state-and-layout', 'data-providers'],
    usedIn: ['Store openings'],
    sections: [
        {
            title: 'Views users save for themselves',
            text: 'Add a user queries module and put `UserQueries` in the view switcher. Open Edit columns, remove Customer and save. Then open the view menu, pick Save as new view and name it: it is listed under My views with the columns you chose, and kept in this browser. Manage views renames and deletes them.',
            example: 'save',
            suggestions: ['Keep the views behind my own API instead of in the browser', 'Leave out Manage views'],
        },
        {
            title: 'The view the list opens on',
            text: 'With `enableSetDefault` the view menu offers Set as default, and `setDefaultView` in `onLoad` keeps the choice. Pick High priority, open the menu again and choose Set as default. Reload the page: the list opens on High priority.',
            example: 'default-view',
            suggestions: ['Keep the default for each user on the server', 'Open the Resolved view when nothing is chosen'],
        },
        {
            title: 'Keep the filter, search and sorting with a view',
            text: 'A user view keeps its columns. `saveWithView` adds anything else, here the filter, the search and the sorting. On High priority, search for "Contoso", sort by Opened from its column menu, and save it as a new view. Switch to Open tickets and back: all three come back with it.',
            example: 'saved-search',
            suggestions: ['Keep the page size with the view too', 'Leave the search out of what a view keeps'],
        },
    ],
}
