import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Customise',
    title: 'Modules',
    lead: 'A module is a feature a control loads as it mounts: sorting, editing or totals in a grid, user views in a dataset control, the map library under a map. The built-in ones are switched on by passing them in `modules`. A module of your own packs hooks, state and what it draws into one piece you can reuse in every grid of your app.',
    iconName: 'Puzzle',
    imports: "import { ClientSideGrid, createEditingModule, IGridModule } from '@talxis/base-controls'",
    knowledge: ['extension-model', 'grid', 'dataset-control', 'data-providers'],
    usedIn: ['Sales pipeline', 'Store openings', 'Office move plan'],
    sections: [
        {
            title: 'Switch features on and off',
            text: 'Each built-in feature is a `create…Module` function. Tick and untick them: the list loads again with the modules it is given. Open a column\'s menu after each change: switch on Grouping and group by Account manager, or Totals and pick Sum under Value.',
            example: 'built-in',
            suggestions: ['Switch on cell selection and copy and paste', 'Start with the deals grouped by stage'],
        },
        {
            title: 'A module of your own',
            text: 'A module has a `name` and an `onLoad` that is handed the grid as it mounts, where it adds its hooks. Make it a function to give it parameters. Name it in `IGridModuleMap` so TypeScript knows it. Double-click a won deal\'s Value, then its Stage.',
            example: 'own',
            suggestions: ['Also lock deals with a close date more than a year away', 'Leave the account manager editable on closed deals'],
        },
        {
            title: 'A module with its own state and UI',
            text: 'What `onLoad` returns is the module\'s instance, which anything inside the grid reads with `useGridModule`. This one counts the deals with unsaved changes and draws a bar under the rows. Change a value, then Save all.',
            example: 'state',
            suggestions: ['Add a Discard all button to the bar', 'Show the total value of the unsaved deals in the bar'],
        },
    ],
}
