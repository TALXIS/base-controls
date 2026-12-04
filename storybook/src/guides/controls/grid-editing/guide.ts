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
            text: 'A validation hook marks a wrong value, and Save waits until it is fixed.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'Contoso signed. Move the deal to Won.', do: 'doubleClick', target: 'cell:Contoso: CRM/stage', pause: 400 },
                    { say: 'Contoso signed. Move the deal to Won.', do: 'type', text: 'Won', pause: 400 },
                    { say: 'Contoso signed. Move the deal to Won.', do: 'press', text: 'Enter', pause: 500 },
                    { say: 'Your rule says a won deal is 100% sure, so its 70% is marked.', do: 'show', target: 'cell:Contoso: CRM/probability', pause: 1600 },
                    { say: 'Try to save anyway.', do: 'click', target: 'text:Save', pause: 900 },
                    { say: 'Save refuses, and the row says so.', do: 'show', target: 'cell:Contoso: CRM/recordSaveStatus', pause: 1400 },
                    { say: 'Fix it to 100.', do: 'doubleClick', target: 'cell:Contoso: CRM/probability', pause: 400 },
                    { say: 'Fix it to 100.', do: 'type', text: '100', pause: 300 },
                    { say: 'Fix it to 100.', do: 'press', text: 'Enter', pause: 500 },
                    { say: 'Valid now, and Save goes through.', do: 'click', target: 'text:Save', pause: 2200 },
                ],
            },
            suggestions: ['Make the close date required for deals worth over 30,000', 'Refuse an account manager who is not on the team'],
        },
        {
            title: 'Lock rows by a rule',
            text: 'A lock hook decides which rows, columns or cells the user may change.',
            example: 'locking',
            demo: {
                steps: [
                    { say: 'Northwind is still open, so its value edits as usual.', do: 'doubleClick', target: 'cell:Northwind/value', pause: 400 },
                    { say: 'Northwind is still open, so its value edits as usual.', do: 'type', text: '35000', pause: 300 },
                    { say: 'Northwind is still open, so its value edits as usual.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Now Northwind signs. Set its stage to Won.', do: 'doubleClick', target: 'cell:Northwind/stage', pause: 400 },
                    { say: 'Now Northwind signs. Set its stage to Won.', do: 'type', text: 'Won', pause: 400 },
                    { say: 'Now Northwind signs. Set its stage to Won.', do: 'press', text: 'Enter', pause: 800 },
                    { say: 'The rule locks the row at once: its value no longer opens.', do: 'doubleClick', target: 'cell:Northwind/value', pause: 2200 },
                ],
            },
            suggestions: ['Lock only the Value column of won deals', 'Lock deals that close in the past'],
        },
        {
            title: 'Save every change at once',
            text: 'With auto-save on, each change is saved the moment it is made.',
            example: 'auto-save',
            demo: {
                steps: [
                    { say: 'Ines gives Ben two of her holiday days. Ben first: 4 becomes 6.', do: 'doubleClick', target: 'cell:Ben Carter/holiday', pause: 300 },
                    { say: 'Ines gives Ben two of her holiday days. Ben first: 4 becomes 6.', do: 'type', text: '6', pause: 300 },
                    { say: 'Enter, and the footer follows the save. There is no Save button.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Then Ines: 3 becomes 1.', do: 'doubleClick', target: 'cell:Ines Costa/holiday', pause: 300 },
                    { say: 'Then Ines: 3 becomes 1.', do: 'type', text: '1', pause: 300 },
                    { say: 'Then Ines: 3 becomes 1.', do: 'press', text: 'Enter', pause: 300 },
                    { say: 'Both are on the server, with nothing else to press.', do: 'show', target: 'text:Saved Ines Costa', pause: 2000 },
                ],
            },
            suggestions: ['Show the time of the last save', 'Turn the saved row green for a moment'],
        },
        {
            title: 'When your server says no',
            text: 'When the server refuses a save, the row keeps its values and shows why.',
            example: 'server-refusal',
            demo: {
                highlights: [{ target: 'cell:Team lunch/amount', label: 'Policy: meals up to $150' }],
                steps: [
                    { say: 'Ben paid $180 for the team lunch. Claim it all.', do: 'doubleClick', target: 'cell:Team lunch/amount', pause: 300 },
                    { say: 'Ben paid $180 for the team lunch. Claim it all.', do: 'type', text: '180', pause: 300 },
                    { say: 'Ben paid $180 for the team lunch. Claim it all.', do: 'press', text: 'Enter', pause: 300 },
                    { say: 'Save sends it to the server, which checks the policy.', do: 'click', target: 'text:Save', pause: 1500 },
                    { say: 'Refused. The row keeps $180 and its red icon says why.', do: 'click', target: 'cell:Team lunch/recordSaveStatus', pause: 2500 },
                    { say: 'Meals are paid up to $150. Dismiss it, and claim that.', do: 'click', target: 'text:Dismiss', pause: 400 },
                    { say: 'Claim the $150 the policy pays.', do: 'doubleClick', target: 'cell:Team lunch/amount', pause: 300 },
                    { say: 'Claim the $150 the policy pays.', do: 'type', text: '150', pause: 300 },
                    { say: 'Claim the $150 the policy pays.', do: 'press', text: 'Enter', pause: 300 },
                    { say: 'Save again: the server takes it, and the icon turns green.', do: 'click', target: 'text:Save', pause: 2200 },
                ],
            },
            suggestions: ['Let a manager\'s claim through above the limit', 'Show how many claims were refused in the footer'],
        },
    ],
}
