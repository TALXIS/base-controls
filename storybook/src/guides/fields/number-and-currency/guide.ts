import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Number and currency',
    lead: 'An input for whole numbers, decimals and money that formats and parses them in the user\'s own number format.',
    iconName: 'NumberField',
    imports: "import { Decimal } from '@talxis/base-controls'",
    knowledge: ['setup', 'form'],
    sections: [
        {
            title: 'A decimal you can edit',
            text: 'The control shows the value formatted and hands the parsed number to `onNotifyOutputChanged` when the user leaves the field.',
            example: 'basics',
            suggestions: ['Make it a currency field with two decimal places'],
        },
    ],
}
