import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Form',
    lead: 'A form that edits one record: you lay out its fields in tabs, columns and sections, and it picks the right input for each field, checks the values, keeps track of unsaved changes and saves through your API. Use it for any detail page, such as an account or an order.',
    iconName: 'Questionnaire',
    imports: "import { Form, XrmForm, createMemoryRecord } from '@talxis/base-controls'",
    knowledge: ['form', 'setup'],
    usedIn: ['Account form', 'Store openings'],
    sections: [
        {
            title: 'A record you can edit',
            text: 'Give `Form.Root` the record in `onLoad`, then bind a `Form.Field` to each column. `Form.Control` draws the input for the column\'s type, and `Form.Ribbon` adds a Save button.',
            example: 'basics',
            suggestions: [
                'Add a website field to the form',
                'Show the form\'s current values as JSON under it',
            ],
        },
        {
            title: 'Tabs, columns and sections',
            text: '`Form.Tabs` holds the open tab in your state. Each `Form.Tab` has columns, each column has sections, and `layout` sets how many cells a section puts in a row.',
            example: 'layout',
            suggestions: [
                'Add a third tab called Notes with a description field',
                'Put the labels above the fields in the Contact section',
            ],
        },
        {
            title: 'Required fields and rules of your own',
            text: 'Clear the email and press Save. A column\'s metadata or `requiredLevel` makes a field required, `validation` adds a rule of your own, and `Form.Notifications` lists what stopped the save.',
            example: 'validation',
            suggestions: [
                'Make the job title required instead of recommended',
                'Only accept email addresses at contoso.example',
            ],
        },
        {
            title: 'Unsaved changes and a save the server refuses',
            text: 'The record\'s `save` stands in for your API. Set the credit limit above 50,000 and press Save: the server refuses it, and its message shows under the field.',
            example: 'saving',
            suggestions: [
                'Save on its own after each change',
                'Show a success message after every save',
            ],
        },
        {
            title: 'Read-only fields',
            text: '`disabled` on a `Form.Control` makes it read-only and shows a lock by its label. Here the account number is always locked, and the toggle locks the rest.',
            example: 'read-only',
            suggestions: [
                'Lock the credit limit once the payment terms are Net 60',
            ],
        },
        {
            title: 'A ribbon of your own',
            text: 'Replace the ribbon through its `onRender` slot. It is handed the save state, the Save text and `onSave`, and `useField` reads the record inside it.',
            example: 'ribbon',
            suggestions: [
                'Add a button that clears the phone number',
                'Show the industry as a coloured tag next to the name',
            ],
        },
        {
            title: 'A Dataverse form from FormXml',
            text: '`XrmForm` draws the tabs, sections and fields of a Dataverse FormXml and hands your form script a Dataverse-style `formContext`. Turn on Credit on hold to show the Reason field and make it required.',
            example: 'form-xml',
            suggestions: [
                'Show a form notification while credit is on hold',
                'Stop the save when the website does not start with https://',
            ],
        },
    ],
}
