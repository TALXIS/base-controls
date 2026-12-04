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
            text: 'A hook on the `validation` service marks a value as wrong, with a message. Litware is Won at 90%, so its probability is red until it is 100. Save keeps the deal back until it is valid.',
            example: 'validation',
            demo: {
                highlights: [{ target: 'cell:Litware/probability', label: 'Won at 90%: refused by your rule' }],
                steps: [
                    { say: 'Your rule: a won deal has a probability of 100%. Litware breaks it, so the cell is red.', do: 'show', target: 'cell:Litware/probability' },
                    { say: 'Set it to 100…', do: 'doubleClick', target: 'cell:Litware/probability', pause: 400 },
                    { say: 'Set it to 100…', do: 'type', text: '100', pause: 300 },
                    { say: 'Set it to 100…', do: 'press', text: 'Enter' },
                    { say: 'Valid now. Move Contoso to Won and its 70% turns red at once.', do: 'doubleClick', target: 'cell:Contoso: CRM/stage', pause: 600 },
                    { say: 'Move Contoso to Won…', do: 'type', text: 'Won', pause: 500 },
                    { say: 'Move Contoso to Won…', do: 'press', text: 'Enter', pause: 400 },
                    { say: 'The rule runs on every change: Contoso\'s probability is red until it is 100.', do: 'show', target: 'cell:Contoso: CRM/probability', pause: 2500 },
                ],
            },
            suggestions: ['Make the close date required for deals worth over 30,000', 'Refuse an account manager who is not on the team'],
        },
        {
            title: 'Lock rows by a rule',
            text: 'A hook on the editing module\'s `locks` decides which rows the user may change. Won and lost deals are locked and show a lock: double-click one and nothing opens.',
            example: 'locking',
            demo: {
                highlights: [{ target: 'cell:Litware/name', label: 'Won: locked' }, { target: 'cell:Woodgrove/name', label: 'Lost: locked' }],
                steps: [
                    { say: 'Won and lost deals carry a lock.', do: 'show', target: 'cell:Litware/name' },
                    { say: 'Double-click Litware\'s value: nothing opens.', do: 'doubleClick', target: 'cell:Litware/value' },
                    { say: 'An open deal edits as usual.', do: 'doubleClick', target: 'cell:Northwind/value', pause: 500 },
                    { say: 'An open deal edits as usual.', do: 'type', text: '45000', pause: 300 },
                    { say: 'An open deal edits as usual.', do: 'press', text: 'Enter', pause: 2000 },
                ],
            },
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
