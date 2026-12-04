import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Editing and validation',
    lead: 'Every cell edits with the field of its type, and hooks decide what may change and what is valid.',
    iconName: 'Edit',
    imports: "import { ClientSideGrid, createEditingModule, IGrid } from '@talxis/base-controls'",
    knowledge: ['grid', 'extension-model', 'data-providers'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Check values by your own rules',
            text: 'A hook on the `validation` service marks a value as wrong, and Save keeps the record back until it is fixed.',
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
            text: 'A hook on the editing module\'s `locks` decides which rows, columns or cells the user may change.',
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
            text: 'With `enableAutoSave` each change goes to the provider at once, and Save and Discard leave the ribbon.',
            example: 'auto-save',
            demo: {
                highlights: [{ target: 'text:Every change is saved as soon as it is made', label: 'No Save button needed' }],
                steps: [
                    { say: 'Ben has 4 days of holiday left. Give him 6.', do: 'doubleClick', target: 'cell:Ben Carter/holiday', pause: 400 },
                    { say: 'Give him 6.', do: 'type', text: '6', pause: 300 },
                    { say: 'Enter saves it straight away.', do: 'press', text: 'Enter', pause: 300 },
                    { say: 'The footer follows the save while the server answers.', do: 'show', target: 'text:Saving Ben Carter…', pause: 1200 },
                    { say: 'Saved, with a tick at the start of the row.', do: 'show', target: 'text:Saved Ben Carter', pause: 2000 },
                ],
            },
            suggestions: ['Show the time of the last save', 'Turn the saved row green for a moment'],
        },
        {
            title: 'When your server says no',
            text: 'When `onRecordSave` answers with `success: false` and `errors`, the row keeps its values and shows why.',
            example: 'server-refusal',
            demo: {
                highlights: [{ target: 'cell:Team lunch/amount', label: 'Policy: meals up to $150' }],
                steps: [
                    { say: 'The expense policy pays meals up to $150. Claim $180 for the team lunch.', do: 'doubleClick', target: 'cell:Team lunch/amount', pause: 400 },
                    { say: 'Claim $180.', do: 'type', text: '180', pause: 300 },
                    { say: 'Claim $180.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Save sends it to the server.', do: 'click', target: 'text:Save', pause: 1800 },
                    { say: 'The server refuses it: the row shows a red icon and keeps $180.', do: 'show', target: 'cell:Team lunch/recordSaveStatus', pause: 1200 },
                    { say: 'Click the icon to read why, under the column it is about.', do: 'click', target: 'cell:Team lunch/recordSaveStatus', pause: 3000 },
                ],
            },
            suggestions: ['Let a manager\'s claim through above the limit', 'Show how many claims were refused in the footer'],
        },
    ],
}
