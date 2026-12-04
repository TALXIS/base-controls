/** The sidebar groups that hold guides, in their order. */
export const GUIDE_GROUPS = ['Fields', 'Controls', 'Customise'] as const

export type IGuideGroup = typeof GUIDE_GROUPS[number]

/** The top-level guides of each group, in sidebar order. */
export const GUIDE_ORDER: Record<IGuideGroup, string[]> = {
    Fields: ['Text', 'Number and currency', 'Date and time', 'Duration', 'Lookup', 'Option set', 'Multi-select option set', 'Two options'],
    Controls: ['Dataset control', 'Grid', 'Task grid and Gantt', 'Checklist', 'Form', 'Map', 'Ribbon', 'Runtime', 'Isolated frame'],
    Customise: ['Theming', 'Languages', 'Slots', 'Hooks', 'Modules', 'A control of your own'],
}

/** The subpages of a guide, by the parent's title, in their order after its Overview. */
export const GUIDE_SUBPAGES: Record<string, string[]> = {
    'Dataset control': ['Views, search and paging', 'Views your users save', 'Layout of your own', 'Extend it'],
    Grid: ['Editing and validation', 'Work like a spreadsheet', 'Sort, filter, group and total', 'Rows, columns and selection', 'Big data on the server', 'Extend it'],
    Checklist: ['Totals, saving and wording', 'Extend it'],
    Ribbon: ['Commands that follow state', 'When something fails', 'Extend it'],
    'Task grid and Gantt': ['Planning in the chart', 'People, checklists and custom columns', 'Views and templates', 'Extend it'],
    Form: ['Fields that work together', 'Saving your way', 'Forms from Dataverse FormXml', 'Extend it'],
    Map: ['Pins and popups', 'Map and list together', 'Extend it'],
}
