import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Editing and validation',
    lead: 'The editing module turns every cell into the right field for its type. Hooks decide which cells the user may change and which values are valid, and you choose whether changes wait for Save or save at once.',
    iconName: 'Edit',
    imports: "import { ClientSideGrid, createEditingModule, IGrid } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model', 'data-providers'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Check values by your own rules',
            text: 'A hook on the `validation` service marks a value as wrong, with a message. Set a deal\'s Stage to Won: its probability turns red until it is 100. Save keeps the deal back until it is valid.',
            example: 'validation',
            suggestions: ['Make the close date required for deals worth over 30,000', 'Refuse an account manager who is not on the team'],
        },
        {
            title: 'Lock rows by a rule',
            text: 'A hook on the editing module\'s `locks` decides which rows the user may change. Won and lost deals are locked and show a lock: double-click one and nothing opens.',
            example: 'locking',
            suggestions: ['Lock only the Value column of won deals', 'Lock deals that close in the past'],
        },
        {
            title: 'Save every change at once',
            text: 'With `enableAutoSave` each change goes to the provider as soon as the user makes it, and Save and Discard leave the ribbon. Change a value and watch the footer: the provider here takes a moment to save.',
            example: 'auto-save',
            suggestions: ['Show the time of the last save', 'Turn the saved row green for a moment'],
        },
        {
            title: 'When your server says no',
            text: 'When the provider\'s `onRecordSave` answers with `success: false` and `errors`, the deal keeps the user\'s values and its row shows a red icon. Set Contoso\'s Value to 60,000, change a Fabrikam deal too, and press Save. Click a red icon to read why, per column.',
            example: 'server-refusal',
            suggestions: ['Let a deal over $50,000 through when its stage is Won', 'Show how many deals were refused in the footer'],
        },
    ],
}
