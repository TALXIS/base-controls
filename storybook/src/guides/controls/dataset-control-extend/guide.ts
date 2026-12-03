import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Extend it',
    lead: 'The control does not care what draws the records, and every part it draws can be changed. Put your own component in the body, change a part by calling its default with new props, or add your own commands to its menus.',
    iconName: 'Puzzle',
    imports: "import { DatasetControl, DatasetControlUiViewSwitcherComponents, IDatasetControl, useDataProviderEvents } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'extension-model', 'state-and-layout'],
    usedIn: ['Trip planner', 'Launch checklist'],
    sections: [
        {
            title: 'Draw the records your own way',
            text: 'The body can hold any component. These cards read the page with `useDataProviderEvents`, and search, paging and the empty state still work around them. Search for "Contoso", then for "nothing".',
            example: 'cards',
            suggestions: ['Show high priority tickets first on each page', 'Draw each card\'s status as a coloured tag'],
        },
        {
            title: 'Change a part by its slots',
            text: 'Each slot hands you its props, and the default is exported. Call it with one prop changed: here the view switcher gets an icon, the search box its own hint and the grid its own words when nothing matches. Search for "zzz".',
            example: 'slots',
            suggestions: ['Show the page number in bold', 'Give the view switcher a tooltip'],
        },
        {
            title: 'Add a command to the view menu',
            text: 'A hook on the view switcher\'s `hooks.commands` adds commands under the views. Open the view menu and pick Summarise this view: a message counts the tickets by status. Switch to High priority and summarise again.',
            example: 'view-command',
            suggestions: ['Add a command that copies the view\'s ticket titles', 'Count the tickets by assignee instead'],
        },
    ],
}
