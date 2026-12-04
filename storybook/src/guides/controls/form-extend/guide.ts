import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Extend it',
    lead: 'Every piece starts from its default: wrap it, change it, or draw it your way.',
    iconName: 'Puzzle',
    imports: "import { Form, FormRibbonComponents, FormUiTabComponents, useField } from '@talxis/base-controls'",
    knowledge: ['form', 'extension-model'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A header over the ribbon',
            text: 'Wrap the default ribbon with a header that follows the record.',
            example: 'ribbon',
            demo: {
                highlights: [{ target: '.ms-Persona', label: 'Your header' }],
                steps: [
                    { say: 'Rename the account…', do: 'click', target: '[data-id="cell-name"] input', pause: 300 },
                    { say: 'Rename the account…', do: 'type', text: 'Fabrikam Robotics', pause: 300 },
                    { say: 'Rename the account…', do: 'press', text: 'Tab', pause: 600 },
                    { say: 'The header follows; Save and unsaved changes are the default ribbon.', do: 'show', target: '.ms-Persona', pause: 2500 },
                ],
            },
            suggestions: ['Add a button that clears the phone number', 'Show the website as a link under the name'],
        },
        {
            title: 'A field drawn your way',
            text: 'Draw one field your way: here a star rating bound to the record.',
            example: 'control',
            demo: {
                highlights: [{ target: '.ms-Rating', label: 'Your control, bound to the field' }],
                steps: [
                    { say: 'Give five stars.', do: 'click', target: '.ms-Rating button:last-of-type', pause: 1200 },
                    { say: 'The form tracks it like any change.', do: 'show', target: 'text:Unsaved changes', pause: 1200 },
                    { say: 'Save keeps it.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Show a smiley next to the stars for 4 or more', 'Lock the stars once the form is saved'],
        },
        {
            title: 'Tabs as steps',
            text: 'Keep the default tabs, number them and add Back and Next to make a wizard.',
            example: 'steps',
            demo: {
                highlights: [{ target: 'text:Next', label: 'Added under the tabs' }],
                steps: [
                    { say: 'Next goes to step 2.', do: 'click', target: 'text:Next', pause: 1200 },
                    { say: 'And on to step 3.', do: 'click', target: 'text:Next', pause: 1200 },
                    { say: 'Back returns.', do: 'click', target: 'text:Back', pause: 2000 },
                ],
            },
            suggestions: ['Turn Next into Save on the last step', 'Only let the user go on when the account name is filled in'],
        },
    ],
}
