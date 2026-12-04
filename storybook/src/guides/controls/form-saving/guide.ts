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
                steps: [
                    { say: 'Petra was promoted. There is no Save button: just change her title.', do: 'click', target: '[data-id="cell-jobtitle"] input', pause: 200 },
                    { say: 'Petra was promoted. There is no Save button: just change her title.', do: 'type', text: 'Purchasing director', pause: 400 },
                    { say: 'Leave the field and it saves itself.', do: 'click', target: '[data-id="cell-email"] input', pause: 1400 },
                    { say: 'Leave the field and it saves itself.', do: 'show', target: 'text:Saved at', pause: 1000 },
                    { say: 'Next, a private address at example.com…', do: 'type', text: 'petra@example.com', pause: 300 },
                    { say: '…which your server refuses, and says why.', do: 'click', target: '[data-id="cell-fullname"] input', pause: 2200 },
                    { say: 'Put her work address back: it saves, and the error goes.', do: 'click', target: '[data-id="cell-email"] input', pause: 200 },
                    { say: 'Put her work address back: it saves, and the error goes.', do: 'type', text: 'petra.novotna@fabrikam.example', pause: 300 },
                    { say: 'Put her work address back: it saves, and the error goes.', do: 'click', target: '[data-id="cell-fullname"] input', pause: 2000 },
                ],
            },
            suggestions: ['Show the time of the last save in the form\'s ribbon', 'Save only after the user stops typing in Notes'],
        },
        {
            title: 'Ask before saving',
            text: 'A save blocker runs before every save and can wait for the user to confirm.',
            example: 'confirm',
            demo: {
                steps: [
                    { say: 'Tailspin Toys wants 35% off its chairs. Save…', do: 'click', target: 'text:Save', pause: 900 },
                    { say: 'Your blocker holds the save and asks first.', do: 'show', target: 'text:Give more than 20% off?', pause: 1500 },
                    { say: 'Go back: nothing is saved.', do: 'click', target: 'text:Go back', pause: 1000 },
                    { say: 'Offer 20% instead, inside the limit.', do: 'click', target: '[data-id="cell-discount"] input', pause: 200 },
                    { say: 'Offer 20% instead, inside the limit.', do: 'type', text: '20', pause: 400 },
                    { say: 'Save again: no question this time.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Ask only when the amount is over 10,000', 'Ask for a reason in the dialog and save it to a field'],
        },
    ],
}
