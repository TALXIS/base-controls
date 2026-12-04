import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Fields that work together',
    lead: 'A form is more than its fields: one answer shows or requires another, your code fills fields in, and the form warns about values that are allowed but worth a second look. Every rule here is plain React state read from the record.',
    iconName: 'Flow',
    imports: "import { Form, IFormApi, useField } from '@talxis/base-controls'",
    knowledge: ['form'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'One answer changes the others',
            text: 'A component inside `Form.Root` reads fields with `useField` and sets the rest from them: `requiredLevel` on a `Form.Field` for the check and on its `Form.Cell` for the asterisk, `disabled` on a `Form.Control` and `visible` on a `Form.Section`. Set Payment to Invoice: Purchase order opens and becomes required. Set Deliver elsewhere to Yes: the delivery address shows. Press Save with them empty.',
            example: 'depends',
            suggestions: ['Make the city required only when the street is filled in', 'Hide Purchase order completely while Payment is Card'],
        },
        {
            title: 'Fill fields from your code',
            text: '`onFormReady` hands you the form\'s API, and `getField(name).setValue(value)` writes a field as the user would. Pick a company from the list above the form: its fields fill in, and the ribbon shows unsaved changes until you save.',
            example: 'fill',
            suggestions: ['Add a Clear button that empties every field', 'Show the form\'s data as JSON under it with getData'],
        },
        {
            title: 'Messages of your own',
            text: '`Form.Notifications` shows the `messages` you pass before the form\'s own errors. Raise the credit limit above 34,500 and the warning goes; set Credit on hold to Yes and a note joins it. Clear the account name and press Save to see an error added to the list.',
            example: 'messages',
            suggestions: ['Turn the warning into an error once the balance is twice the limit', 'Add a success message after every save'],
        },
    ],
}
