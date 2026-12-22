import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'All fields',
    lead: 'An input for every type of value: text, money, dates, choices and records from other tables.',
    iconName: 'FormLibrary',
    imports: "import { TextField, Decimal, DateTime, Duration, Lookup, OptionSet, MultiSelectOptionSet, TwoOptions } from '@talxis/frontend'",
    knowledge: ['fields', 'form', 'app', 'localization'],
    usedIn: ['Customer orders', 'Store openings'],
    sections: [
        {
            title: 'Every type of value, in each user\'s format',
            text: 'One card with a field of every type. Pick who opens it, and it reads their way.',
            example: 'every-type',
            suggestions: ['Add a user in Paris', 'Put the money and the dates on two separate cards', 'Show the number of days until the first delivery'],
            demo: {
                steps: [
                    { say: 'The shops drink more coffee than planned. Type 1380 kilos a month.', do: 'click', target: '[data-id="cell-monthly-order"] input', pause: 200 },
                    { say: 'The shops drink more coffee than planned. Type 1380 kilos a month.', do: 'type', text: '1380', pause: 300 },
                    { say: 'The yearly value follows. The deal is done: open the status.', do: 'click', target: '[data-id="cell-status"] .ms-ComboBox-Input', pause: 1600 },
                    { say: 'Pick Signed: the field turns green.', do: 'click', target: 'text:Signed', pause: 1400 },
                    { say: 'Jonas opens it in Berlin: amounts, dates and lengths of time are German now.', do: 'click', target: 'text:Jonas in Berlin', pause: 3000 },
                    { say: 'He needs a little more, and types it the German way: 1.400,75.', do: 'click', target: '[data-id="cell-monthly-order"] input', pause: 200 },
                    { say: 'He needs a little more, and types it the German way: 1.400,75.', do: 'type', text: '1.400,75', pause: 400 },
                    { say: 'Emma in Boston reads 1,400.75: one value, and a format for each of them.', do: 'click', target: 'text:Emma in Boston', pause: 3000 },
                ],
            },
        },
        {
            title: 'Required, refused and read only',
            text: 'Your rules say what is missing or wrong, and one switch in the code locks every field.',
            example: 'rules',
            suggestions: ['Also refuse a start date in the past', 'Require at least two blends', 'Keep the unloading time editable after signing'],
            demo: {
                steps: [
                    { say: 'Two things stop this contract: no supplier, and it is over budget.', do: 'show', target: 'text:Left to fix: 2', pause: 1800 },
                    { say: 'Fabrikam comes down to 120,000. Type it over the 140,000.', do: 'click', target: '[data-id="cell-yearly-value"] input', pause: 200 },
                    { say: 'Fabrikam comes down to 120,000. Type it over the 140,000.', do: 'type', text: '120000', pause: 400 },
                    { say: 'Within budget, so that message goes. Now the supplier.', do: 'click', target: '[data-id="cell-supplier"] input', pause: 1600 },
                    { say: 'Pick Fabrikam Roasters.', do: 'click', target: 'text:Fabrikam Roasters', pause: 1200 },
                    { say: 'Nothing is left to fix. Sign it.', do: 'click', target: 'text:Sign', pause: 600 },
                    { say: 'Signed: every field is read only, and each still shows its value.', do: 'show', target: '[data-id="cell-status"] input', pause: 3000 },
                ],
            },
        },
        {
            title: 'Three lines for any field',
            text: 'Every field takes the same three: `context`, `parameters` and `onNotifyOutputChanged`.',
            example: 'three-lines',
            suggestions: ['Add a yes or no field', 'Work out the unloading speed in kilos a minute'],
            demo: {
                steps: [
                    { say: 'The van brings more than planned. Type 1,480.5.', do: 'click', target: '[data-id="cell-weight"] input', pause: 200 },
                    { say: 'The van brings more than planned. Type 1,480.5.', do: 'type', text: '1,480.5', pause: 400 },
                    { say: 'Leave the field: your code gets a plain number, 1480.5.', do: 'click', target: '[data-id="cell-minutes"] input', pause: 1800 },
                    { say: 'More to unload, more time: type 2 hours.', do: 'type', text: ' 2 hours', pause: 300 },
                    { say: 'More to unload, more time: type 2 hours.', do: 'press', text: 'Enter', pause: 300 },
                    { say: 'You get 120, in minutes. Your code never parses a text.', do: 'click', target: '[data-id="cell-weight"] input', pause: 2600 },
                ],
            },
        },
    ],
}
