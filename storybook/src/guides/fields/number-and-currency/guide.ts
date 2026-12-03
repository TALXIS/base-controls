import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Number and currency',
    lead: 'An input for whole numbers, decimals and money. It shows the value in the user\'s own number format and hands you back a plain number.',
    iconName: 'NumberField',
    imports: "import { Decimal } from '@talxis/base-controls'",
    knowledge: ['form', 'setup', 'localization'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A decimal with fixed places',
            text: 'The field shows the number formatted, with `Precision` decimal places. When the user leaves it, `onNotifyOutputChanged` gets the number they typed, parsed.',
            example: 'basics',
            suggestions: ['Show three decimal places', 'Add a button that clears the field'],
        },
        {
            title: 'Whole numbers with spin buttons',
            text: 'The `Whole.None` type takes whole numbers. `EnableSpinButton` adds up and down buttons, and the arrow keys step the value too.',
            example: 'whole-number',
            suggestions: ['Never let the seats go below 1', 'Step a decimal by 0.5 instead'],
        },
        {
            title: 'Money',
            text: 'The `Currency` type shows `formatted`, so hand it the amount written with its symbol. `context.formatting.formatCurrency` writes it in the user\'s format and currency.',
            example: 'currency',
            suggestions: ['Show the budget in euros, as a German user sees it', 'Show whole amounts without cents'],
        },
        {
            title: 'Tell the user what is wrong',
            text: 'Check the reported number and hand back `errorMessage`. Text that is not a number is reported as the text itself, so check for that too.',
            example: 'validation',
            suggestions: ['Allow discounts up to 75 %', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set. It hides the spin buttons and keeps the copy button.',
            example: 'read-only',
        },
        {
            title: 'A unit after the number',
            text: 'The field draws a Fluent text field. `onOverrideComponentProps` hands you its props; spread them and add Fluent\'s `suffix`.',
            example: 'customise',
            suggestions: ['Put a currency code before the number with `prefix`', 'Make the input wider'],
        },
    ],
}
