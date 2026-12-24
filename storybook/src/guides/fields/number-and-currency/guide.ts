import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Number and currency',
    lead: 'Numbers and money, typed in the user\'s own format and handed back as plain numbers.',
    iconName: 'NumberField',
    imports: "import { Decimal } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'app', 'localization'],
    usedIn: ['Customer orders'],
    sections: [
        {
            title: 'In the user\'s format',
            text: 'Each user types and reads numbers their own way; you always get the same number.',
            example: 'basics',
            demo: {
                steps: [
                    { say: 'The scales in Hamburg say more. Type it the German way: 2.499,9.', do: 'click', target: '[data-id="cell-de-DE"] input', pause: 300 },
                    { say: 'The scales in Hamburg say more. Type it the German way: 2.499,9.', do: 'type', text: '2.499,9', pause: 500 },
                    { say: 'Leave the field: each user reads it their way, and you get 2499.9.', do: 'click', target: '[data-id="cell-en-US"] input', pause: 3000 },
                ],
            },
            suggestions: ['Add a French field', 'Show three decimal places'],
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
                    { say: '…and leave: no decimals for yen, so it reads ¥980,001.', do: 'click', target: '[data-id="cell-INV-3101"] input', pause: 2600 },
                ],
            },
            suggestions: ['Add an invoice in Swiss francs', 'Show whole amounts without cents'],
        },
        {
            title: 'Buttons to count',
            text: 'Whole numbers can get up and down buttons, and the arrow keys count too.',
            example: 'whole-number',
            demo: {
                steps: [
                    { say: 'The grandparents come along: two adults more.', do: 'click', target: '[data-id="cell-adults"] [data-icon-name="ChevronUpSmall"]', pause: 700 },
                    { say: 'The grandparents come along: two adults more.', do: 'click', target: '[data-id="cell-adults"] [data-icon-name="ChevronUpSmall"]', pause: 1400 },
                    { say: 'And a friend of the children. The up arrow key counts as well.', do: 'click', target: '[data-id="cell-children"] input', pause: 400 },
                    { say: 'And a friend of the children. The up arrow key counts as well.', do: 'press', text: 'ArrowUp', pause: 1400 },
                    { say: 'Four adults and two children: $220.', do: 'show', target: '[data-id="cell-total"] input', pause: 2200 },
                ],
            },
            suggestions: ['Never let a number go below 0', 'Add a price for students'],
        },
        {
            title: 'Limits and messages',
            text: 'Check the number against your limits, and the field says why it is refused.',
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
            title: 'Units and prefixes',
            text: 'Change the input the field draws, to put a unit or a currency code beside the number.',
            example: 'customise',
            demo: {
                steps: [
                    { say: 'The café takes the room next door as well. Type 120.', do: 'click', target: '[data-id="cell-area"] input', pause: 300 },
                    { say: 'The café takes the room next door as well. Type 120.', do: 'type', text: '120', pause: 400 },
                    { say: 'Leave the field: the unit stays, and the monthly rent follows.', do: 'click', target: '[data-id="cell-rent"] input', pause: 2500 },
                ],
            },
            suggestions: ['Put the currency code after the number', 'Make the input wider'],
        },
    ],
}
