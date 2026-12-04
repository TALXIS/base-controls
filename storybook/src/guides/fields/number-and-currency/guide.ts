import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Number and currency',
    lead: 'Numbers and money, typed in the user\'s own format and handed back as plain numbers.',
    iconName: 'NumberField',
    imports: "import { Decimal } from '@talxis/base-controls'",
    knowledge: ['form', 'setup', 'localization'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'In the user\'s format',
            text: 'Each user types and reads numbers their own way; you always get the same number.',
            example: 'basics',
            demo: {
                highlights: [{ target: 'input[value="1.250,50"]', label: 'German: comma for decimals' }],
                steps: [
                    { say: 'One weight, written three ways.', do: 'show', target: 'input[value="1.250,50"]' },
                    { say: 'Type a weight the German way.', do: 'click', target: 'input[value="1.250,50"]', pause: 300 },
                    { say: 'Type a weight the German way.', do: 'type', text: '2.499,9', pause: 400 },
                    { say: 'Leave the field: every user sees 2499.9 in their own format.', do: 'click', target: 'input[value="1,250.50"]', pause: 2500 },
                ],
            },
            suggestions: ['Add a French field', 'Show three decimal places'],
        },
        {
            title: 'Spin buttons',
            text: 'Whole numbers can get up and down buttons, and the arrow keys step them too.',
            example: 'whole-number',
            demo: {
                highlights: [{ target: '[data-icon-name="ChevronUpSmall"]', label: 'Step up or down' }],
                steps: [
                    { say: 'Add a ticket.', do: 'click', target: '[data-icon-name="ChevronUpSmall"]', pause: 700 },
                    { say: 'And another: the total follows.', do: 'click', target: '[data-icon-name="ChevronUpSmall"]', pause: 1200 },
                    { say: 'The arrow keys step it too.', do: 'click', target: 'input[value="6"]', pause: 300 },
                    { say: 'The arrow keys step it too.', do: 'press', text: 'ArrowDown', pause: 1800 },
                ],
            },
            suggestions: ['Never let the tickets go below 1', 'Show the tickets in words under the field'],
        },
        {
            title: 'A currency per record',
            text: 'Each record shows its amount in its own currency and precision.',
            example: 'currency',
            demo: {
                highlights: [{ target: 'input[value="¥1,250,000"]', label: 'Yen: no decimals' }, { target: 'input[value="£8,950.50"]', label: 'Pounds' }],
                steps: [
                    { say: 'Change the pound invoice.', do: 'click', target: 'input[value="£8,950.50"]', pause: 300 },
                    { say: 'Type just the number.', do: 'type', text: '9200', pause: 400 },
                    { say: 'Leave the field: it is written in pounds again.', do: 'click', target: 'input[value="€12,400.00"]', pause: 2500 },
                ],
            },
            suggestions: ['Add an invoice in Swiss francs', 'Show whole amounts without cents'],
        },
        {
            title: 'Limits and messages',
            text: 'Check the number against your limits and the field shows why it is refused.',
            example: 'validation',
            demo: {
                highlights: [{ target: 'text:A discount is between 0 and 50 %.', label: 'Over your 50 % limit' }],
                steps: [
                    { say: 'A 65 % discount breaks your limit, so there is no total.', do: 'show', target: 'text:A discount is between 0 and 50 %.' },
                    { say: 'Lower the discount.', do: 'click', target: 'input[aria-invalid="true"]', pause: 300 },
                    { say: 'Lower the discount.', do: 'type', text: '15', pause: 400 },
                    { say: 'Leave the field: the message goes and the total appears.', do: 'click', target: 'input[value="3"]', pause: 2500 },
                ],
            },
            suggestions: ['Allow discounts up to 75 %', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'A read-only number hides its spin buttons and keeps its format.',
            example: 'read-only',
            demo: {
                highlights: [{ target: 'input[value="1,840"]', label: 'Locked, still formatted' }],
            },
        },
        {
            title: 'Units and prefixes',
            text: 'Change the input the field draws to put a unit or a code beside the number.',
            example: 'customise',
            demo: {
                highlights: [{ target: 'text:m²', label: 'Your unit' }, { target: 'text:EUR', label: 'Your prefix' }],
                steps: [
                    { say: 'Change the floor area.', do: 'click', target: 'input[value="86.5"]', pause: 300 },
                    { say: 'Change the floor area.', do: 'type', text: '120', pause: 400 },
                    { say: 'Leave the field: the unit stays and the rent follows.', do: 'click', target: 'input[value="24.00"]', pause: 2500 },
                ],
            },
            suggestions: ['Put the currency code after the number', 'Make the input wider'],
        },
    ],
}
