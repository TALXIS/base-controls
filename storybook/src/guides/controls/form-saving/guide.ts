import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Saving your way',
    lead: 'The form saves when the user presses Save, unless you say otherwise. Save every change as it happens, or stop a save to ask the user first.',
    iconName: 'Save',
    imports: "import { Dialog, Form, useForm } from '@talxis/base-controls'",
    knowledge: ['form'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'Save as you go',
            text: 'With `enableAutoSave`, each change the user finishes is saved on its own, and `onBeforeSave` and `onAfterSave` tell the page how it went. Change the job title and click outside it: the line under the form says when it was saved. Change the email to an address at example.com: the server refuses it.',
            example: 'auto',
            suggestions: ['Show the time of the last save in the form\'s ribbon', 'Save only after the user stops typing in Notes'],
        },
        {
            title: 'Ask before saving',
            text: '`useForm().addSaveBlocker` runs before every save and can wait for the user. This one asks when the discount is over 20%. Set the discount to 35 and press Save, then choose Go back or Save anyway.',
            example: 'confirm',
            suggestions: ['Ask only when the amount is over 10,000', 'Ask for a reason in the dialog and save it to a field'],
        },
    ],
}
