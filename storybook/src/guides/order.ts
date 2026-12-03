/** The sidebar groups that hold guides, in their order. */
export const GUIDE_GROUPS = ['Fields', 'Controls', 'Customise'] as const

export type IGuideGroup = typeof GUIDE_GROUPS[number]

/** The top-level guides of each group, in sidebar order. */
export const GUIDE_ORDER: Record<IGuideGroup, string[]> = {
    Fields: ['Text', 'Number and currency', 'Date and time', 'Duration', 'Lookup', 'Option set', 'Multi-select option set', 'Two options'],
    Controls: ['Dataset control', 'Grid', 'Task grid and Gantt', 'Checklist', 'Form', 'Map', 'Ribbon'],
    Customise: ['Theming', 'Languages', 'Slots', 'Hooks', 'Modules', 'A control of your own'],
}

/** The subpages of a guide, by the parent's title, in their order after its Overview. */
export const GUIDE_SUBPAGES: Record<string, string[]> = {
    'Task grid and Gantt': ['Planning in the chart', 'Extend it'],
    Form: ['Forms from Dataverse FormXml', 'Extend it'],
    Map: ['Pins and popups', 'Extend it'],
}
