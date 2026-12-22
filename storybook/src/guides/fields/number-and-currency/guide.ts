import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Number and currency',
    lead: 'Numbers and money, typed in the user\'s own format and handed back as plain numbers.',
    iconName: 'NumberField',
    imports: "import { Decimal } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'app', 'localization'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'In the user\'s format',
            text: 'Each user types and reads numbers their own way; you always get the same number.',
            example: 'basics',
            demo: {
                steps: [
                    { say: 'Type a weight the German way: 2.499,9.', do: 'click', target: '[data-id="cell-de-DE"] input', pause: 300 },
                    { say: 'Type a weight the German way: 2.499,9.', do: 'type', text: '2.499,9', pause: 500 },
                    { say: 'Leave the field: each user reads it their way, and you get 2499.9.', do: 'click', target: '[data-id="cell-en-US"] input', pause: 3000 },
                ],
            },
            suggestions: ['Add a French field', 'Show three decimal places'],
        },
        {
            title: 'Spin buttons',
            text: 'Whole numbers can get up and down buttons, and the arrow keys step them too.',
            example: 'whole-number',
            demo: {
                highlights: [{ target: '[data-id="cell-tickets"] [data-icon-name="ChevronUpSmall"]', label: 'Step up or down' }],
                steps: [
                    { say: 'Add a ticket.', do: 'click', target: '[data-id="cell-tickets"] [data-icon-name="ChevronUpSmall"]', pause: 800 },
                    { say: 'And another: the total follows.', do: 'click', target: '[data-id="cell-tickets"] [data-icon-name="ChevronUpSmall"]', pause: 1200 },
                    { say: 'The arrow keys step it too.', do: 'click', target: '[data-id="cell-tickets"] input', pause: 300 },
                    { say: 'The arrow keys step it too.', do: 'press', text: 'ArrowDown', pause: 2000 },
                ],
            },
            suggestions: ['Never let the tickets go below 1', 'Show the tickets in words under the field'],
        },
        {
            title: 'A currency per record',
            text: 'Each record shows its amount in its own currency and precision.',
            example: 'currency',
            demo: {
                steps: [
                    { say: 'Thames Tea Rooms orders more. Type the new total, no symbol needed.', do: 'click', target: '[data-id="cell-INV-3102"] input', pause: 300 },
                    { say: 'Thames Tea Rooms orders more. Type the new total, no symbol needed.', do: 'type', text: '9200', pause: 400 },
                    { say: 'Leave the field: £9,200.00, in pounds with pence.', do: 'click', target: '[data-id="cell-INV-3103"] input', pause: 1800 },
                    { say: 'Yen has no smaller unit. Type 980000.75 for Kyoto…', do: 'type', text: '980000.75', pause: 400 },
                    { say: '…and leave: the precision of the record rounds it to ¥980,001.', do: 'click', target: '[data-id="cell-INV-3101"] input', pause: 2600 },
                ],
            },
            suggestions: ['Add an invoice in Swiss francs', 'Show whole amounts without cents'],
        },
        {
            title: 'Limits and messages',
            text: 'Check the number against your limits and the field shows why it is refused.',
            example: 'validation',
            demo: {
                steps: [
                    { say: '65 % breaks your limit, so there is no total. Lower it.', do: 'click', target: '[data-id="cell-discount"] input', pause: 300 },
                    { say: '65 % breaks your limit, so there is no total. Lower it.', do: 'type', text: '15', pause: 400 },
                    { say: 'Leave the field: the message goes and the total appears.', do: 'click', target: '[data-id="cell-quantity"] input', pause: 2500 },
                ],
            },
            suggestions: ['Allow discounts up to 75 %', 'Refuse more than 10 machines'],
        },
        {
            title: 'Read only',
            text: 'A read-only number hides its spin buttons and keeps its format.',
            example: 'read-only',
            demo: {
                steps: [
                    { say: 'The warehouse system keeps the stock, so it is locked: no spin buttons.', do: 'show', target: '[data-id="cell-stock"] input', pause: 1800 },
                    { say: 'Open a stock count: the buttons appear.', do: 'click', target: '[data-id="cell-count"] button', pause: 1200 },
                    { say: 'Two sleeves were split open. Step the stock down twice.', do: 'click', target: '[data-id="cell-stock"] [data-icon-name="ChevronDownSmall"]', pause: 600 },
                    { say: 'Two sleeves were split open. Step the stock down twice.', do: 'click', target: '[data-id="cell-stock"] [data-icon-name="ChevronDownSmall"]', pause: 1000 },
                    { say: 'Close the count: 1,838 stays, locked and in the user\'s format.', do: 'click', target: '[data-id="cell-count"] button', pause: 2400 },
                ],
            },
            suggestions: ['Show who last counted the stock under the field'],
        },
        {
            title: 'Units and prefixes',
            text: 'Change the input the field draws to put a unit or a code beside the number.',
            example: 'customise',
            demo: {
                highlights: [{ target: '[data-id="cell-area"] .ms-TextField-suffix', label: 'Your unit' }],
                steps: [
                    { say: 'Change the floor area.', do: 'click', target: '[data-id="cell-area"] input', pause: 300 },
                    { say: 'Change the floor area.', do: 'type', text: '120', pause: 400 },
                    { say: 'Leave the field: the unit stays and the monthly rent follows.', do: 'click', target: '[data-id="cell-rent"] input', pause: 2500 },
                ],
            },
            suggestions: ['Put the currency code after the number', 'Make the input wider'],
        },
    ],
}
