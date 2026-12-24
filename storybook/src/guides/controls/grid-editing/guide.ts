import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Grid',
    title: 'Editing and validation',
    lead: 'Your rules decide what is valid and what may change, and every row shows how its save went.',
    iconName: 'Edit',
    imports: "import { Grid, createEditingModule, IGrid } from '@talxis/frontend'",
    knowledge: ['grid', 'grid-customize', 'extending', 'data'],
    usedIn: ['Sales pipeline', 'Store openings'],
    sections: [
        {
            title: 'Check values by your own rules',
            text: 'A rule compares any fields of a row. A wrong value is marked, and Save waits until it is fixed.',
            example: 'validation',
            demo: {
                steps: [
                    { say: 'Contoso signed! Move the deal to Won.', do: 'doubleClick', target: 'cell:Contoso: CRM/stage', pause: 800 },
                    { say: 'Contoso signed! Move the deal to Won.', do: 'click', target: '.ms-ComboBox-option:nth-child(4)', pause: 900 },
                    { say: 'Your rule: a won deal is 100% sure. Its 70% is marked at once.', do: 'show', target: 'cell:Contoso: CRM/probability', pause: 1800 },
                    { say: 'Save anyway? The row is refused.', do: 'click', target: 'text:Save', pause: 1600 },
                    { say: 'Make it 100.', do: 'doubleClick', target: 'cell:Contoso: CRM/probability', pause: 400 },
                    { say: 'Make it 100.', do: 'type', text: '100', pause: 300 },
                    { say: 'Make it 100.', do: 'press', text: 'Enter', pause: 900 },
                    { say: 'Valid now, and Save goes through.', do: 'click', target: 'text:Save', pause: 2400 },
                ],
            },
            suggestions: ['Make the close date required for deals worth over 30,000', 'Refuse an account manager who is not on the team'],
        },
        {
            title: 'Lock rows by a rule',
            text: 'Closed deals lock themselves. A rule can lock rows, columns or single cells.',
            example: 'locking',
            demo: {
                steps: [
                    { say: 'Won and lost deals are locked, and dimmed. Northwind is about to join them.', do: 'show', target: 'cell:Litware/name', pause: 1800 },
                    { say: 'Northwind signed. Set its stage to Won.', do: 'doubleClick', target: 'cell:Northwind/stage', pause: 800 },
                    { say: 'Northwind signed. Set its stage to Won.', do: 'click', target: '.ms-ComboBox-option:nth-child(4)', pause: 1400 },
                    { say: 'The row locks at once: its value no longer opens.', do: 'doubleClick', target: 'cell:Northwind/value', pause: 2400 },
                ],
            },
            suggestions: ['Lock only the Value column of won deals', 'Lock deals that close in the past'],
        },
        {
            title: 'Save every change at once',
            text: 'With auto-save there is no Save button. Switches and boxes can stay open in every row.',
            example: 'auto-save',
            demo: {
                steps: [
                    { say: 'Riverside Kiosk now opens on Sundays. Flip its switch, with nothing to open first.', do: 'click', target: '.ag-row[row-id="st2"] .ag-cell[col-id="sunday"] .ms-Toggle-background', pause: 700 },
                    { say: 'Its row saves by itself, and says so.', do: 'show', target: 'text:Riverside Kiosk is saved', pause: 1800 },
                    { say: 'Harbour Front adds five seats: click and type.', do: 'click', target: '.ag-row[row-id="st4"] .ag-cell[col-id="seats"] input', pause: 400 },
                    { say: 'Harbour Front adds five seats: click and type.', do: 'type', text: '60', pause: 300 },
                    { say: 'Harbour Front adds five seats: click and type.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Saved as well, one row at a time.', do: 'show', target: 'text:Harbour Front is saved', pause: 2000 },
                ],
            },
            suggestions: ['Show the time of the last save', 'Open only the switches, not the seats'],
        },
        {
            title: 'When your server says no',
            text: 'A refused row keeps its values, and its red icon gives the reason your server sent.',
            example: 'server-refusal',
            demo: {
                steps: [
                    { say: 'The team lunch cost $180. Claim it all.', do: 'doubleClick', target: 'cell:Team lunch/amount', pause: 300 },
                    { say: 'The team lunch cost $180. Claim it all.', do: 'type', text: '180', pause: 300 },
                    { say: 'The team lunch cost $180. Claim it all.', do: 'press', text: 'Enter', pause: 500 },
                    { say: 'Save sends it to the server, which knows the expense policy.', do: 'click', target: 'text:Save', pause: 1500 },
                    { say: 'Refused. The red icon says why: meals are paid up to $150.', do: 'click', target: 'cell:Team lunch/recordSaveStatus', pause: 3000 },
                    { say: 'Fair enough. Claim $150 and save again.', do: 'click', target: 'text:Dismiss', pause: 400 },
                    { say: 'Fair enough. Claim $150 and save again.', do: 'doubleClick', target: 'cell:Team lunch/amount', pause: 300 },
                    { say: 'Fair enough. Claim $150 and save again.', do: 'type', text: '150', pause: 300 },
                    { say: 'Fair enough. Claim $150 and save again.', do: 'press', text: 'Enter', pause: 300 },
                    { say: 'Fair enough. Claim $150 and save again.', do: 'click', target: 'text:Save', pause: 900 },
                    { say: 'The server takes it, and the row gets its green tick.', do: 'show', target: 'cell:Team lunch/recordSaveStatus', pause: 1800 },
                ],
            },
            suggestions: ['Let a manager\'s claim through above the limit', 'Show how many claims were refused in the footer'],
        },
    ],
}
