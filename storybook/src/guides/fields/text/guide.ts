import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Text',
    lead: 'An input for names, notes, email addresses, phone numbers and web addresses. Use it wherever a user types free text.',
    iconName: 'TextField',
    imports: "import { TextField } from '@talxis/base-controls'",
    knowledge: ['form', 'setup'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A text the user can edit',
            text: 'Hand the text in as `value.raw`. The field reports the new text to `onNotifyOutputChanged` when the user leaves it, and `Placeholder` shows while it is empty.',
            example: 'basics',
            suggestions: ['Add a button that clears the field', 'Focus the field when the page opens'],
        },
        {
            title: 'Long text over several lines',
            text: 'The `Multiple` type draws a text area that keeps line breaks.',
            example: 'long-text',
            suggestions: ['Make the text area taller'],
        },
        {
            title: 'Email, phone and web addresses',
            text: 'These types add a button that writes an email, calls the number or opens the page. Set `EnableTypeSuffix` to `false` to hide it.',
            example: 'contact',
            suggestions: ['Hide the button on the phone field', 'Add a second email address'],
        },
        {
            title: 'Tell the user what is wrong',
            text: 'Check the reported text yourself and hand back `error` and `errorMessage`. `ShowErrorMessage` shows the message under the field; without it only the outline turns red.',
            example: 'validation',
            suggestions: ['Only accept addresses at contoso-coffee.com', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only, with a copy button',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set to make it read only. `EnableCopyButton` adds a copy button that shows on hover.',
            example: 'read-only',
            suggestions: ['Make the field editable when a checkbox is ticked'],
        },
        {
            title: 'Change the input underneath',
            text: 'The field draws a Fluent text field. `onOverrideComponentProps` hands you its props to change; spread them and set what you need, here a length limit and a counter.',
            example: 'customise',
            suggestions: ['Turn the counter red near the limit', 'Add a label above the input with Fluent\'s `label` prop'],
        },
    ],
}
