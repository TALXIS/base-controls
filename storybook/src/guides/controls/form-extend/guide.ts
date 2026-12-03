import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Extend it',
    lead: 'Every piece of the form is a slot that starts from its default: wrap the ribbon, draw one field your own way, or turn the tabs into steps. The form keeps tracking changes, checking values and saving as before.',
    iconName: 'Puzzle',
    imports: "import { Form, FormRibbonComponents, FormUiTabComponents, useField } from '@talxis/base-controls'",
    knowledge: ['form', 'extension-model'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'Wrap the ribbon',
            text: 'The ribbon\'s `onRender` slot is handed the save state, the Save text and `onSave`. This one draws the account\'s name and industry beside the default ribbon, which it gets from `FormRibbonComponents.onRender`. Change the name or the industry and the header follows.',
            example: 'ribbon',
            suggestions: ['Add a button that clears the phone number', 'Show the website as a link under the name'],
        },
        {
            title: 'A field drawn your own way',
            text: 'The `onRenderControl` slot of `Form.Control` draws one field. Here the satisfaction score is a row of stars that reads and writes the field with `useField`. Click a star: the ribbon shows unsaved changes and Save keeps it.',
            example: 'control',
            suggestions: ['Show a smiley next to the stars for 4 or more', 'Lock the stars once the form is saved'],
        },
        {
            title: 'Tabs as steps',
            text: 'The tabs\' `onRender` slot gets the tabs, the open one and `onSelect`. This one numbers the tabs, keeps the default strip from `FormUiTabComponents.onRender`, and adds Back and Next under it.',
            example: 'steps',
            suggestions: ['Turn Next into Save on the last step', 'Only let the user go on when the account name is filled in'],
        },
    ],
}
