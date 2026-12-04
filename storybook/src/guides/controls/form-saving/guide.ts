import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Saving your way',
    lead: 'Save every change as it happens, or stop a save to ask the user first.',
    iconName: 'Save',
    imports: "import { Dialog, Form, useForm } from '@talxis/base-controls'",
    knowledge: ['form'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'Save as you go',
            text: 'Every change saves on its own the moment the user leaves the field.',
            example: 'auto',
            demo: {
                highlights: [{ target: 'text:All changes saved', label: 'Follows every save' }],
                steps: [
                    { say: 'Change the job title…', do: 'click', target: '[data-id="cell-jobtitle"] input', pause: 300 },
                    { say: 'Change the job title…', do: 'type', text: 'Purchasing director', pause: 300 },
                    { say: '…and leave the field: it saves on its own.', do: 'press', text: 'Tab', pause: 1800 },
                    { say: 'An address at example.com…', do: 'click', target: '[data-id="cell-email"] input', pause: 300 },
                    { say: 'An address at example.com…', do: 'type', text: 'petra@example.com', pause: 300 },
                    { say: '…is refused by the server, with its reason.', do: 'press', text: 'Tab', pause: 2500 },
                ],
            },
            suggestions: ['Show the time of the last save in the form\'s ribbon', 'Save only after the user stops typing in Notes'],
        },
        {
            title: 'Ask before saving',
            text: 'A save blocker runs before every save and can wait for the user to confirm.',
            example: 'confirm',
            demo: {
                highlights: [{ target: '[data-id="cell-discount"]', label: 'Over 20%: asks first' }],
                steps: [
                    { say: 'The discount is 35%. Save…', do: 'click', target: 'text:Save', pause: 1200 },
                    { say: 'The blocker asks first. Go back keeps it unsaved.', do: 'click', target: 'text:Go back', pause: 1200 },
                    { say: 'Save again…', do: 'click', target: 'text:Save', pause: 1000 },
                    { say: '…and this time save anyway.', do: 'click', target: 'text:Save anyway', pause: 2000 },
                ],
            },
            suggestions: ['Ask only when the amount is over 10,000', 'Ask for a reason in the dialog and save it to a field'],
        },
    ],
}
