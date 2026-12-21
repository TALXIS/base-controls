import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Fields that work together',
    lead: 'Fields that react to each other, fill in from your code and warn in your words.',
    iconName: 'Flow',
    imports: "import { Form, IFormApi, useField } from '@talxis/base-controls'",
    knowledge: ['form'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'One answer changes others',
            text: 'One answer locks, requires or shows other fields and whole sections.',
            example: 'depends',
            demo: {
                highlights: [{ target: '[data-id="cell-ponumber"]', label: 'Purchase order' }],
                steps: [
                    { say: 'Paid by card, an order needs no purchase order, so that field is locked.', do: 'show', target: '[data-id="cell-ponumber"]', pause: 1600 },
                    { say: 'This customer pays on invoice instead.', do: 'click', target: 'input[role=combobox]', pause: 200 },
                    { say: 'This customer pays on invoice instead.', do: 'type', text: 'Invoice', pause: 300 },
                    { say: 'This customer pays on invoice instead.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'Purchase order opens, and is now required.', do: 'show', target: '[data-id="cell-ponumber"]', pause: 1500 },
                    { say: 'The goods go to a building site. Deliver elsewhere…', do: 'click', target: 'button[role=switch]', pause: 600 },
                    { say: '…brings in a whole section, required too.', do: 'show', target: 'text:Delivery address', pause: 1400 },
                    { say: 'Save, and the form lists the three fields still empty.', do: 'click', target: 'text:Save', pause: 1400 },
                    { say: 'Save, and the form lists the three fields still empty.', do: 'click', target: 'text:Select to view them', pause: 2400 },
                    { say: 'Save, and the form lists the three fields still empty.', do: 'click', target: 'text:Select to view them', pause: 600 },
                ],
            },
            suggestions: ['Make the city required only when the street is filled in', 'Hide Purchase order completely while Payment is Card'],
        },
        {
            title: 'Fill fields from your code',
            text: 'Your code fills fields in through the form\'s API, just as if the user had typed.',
            example: 'fill',
            demo: {
                steps: [
                    { say: 'A new customer reads out their company number. Look it up.', do: 'click', target: '.ms-Dropdown', pause: 700 },
                    { say: 'A new customer reads out their company number. Look it up.', do: 'click', target: 'text:Fourth Coffee Ltd (09877321)', pause: 900 },
                    { say: 'Your code fills five fields at once, as if they were typed.', do: 'show', target: 'text:Unsaved changes', pause: 1600 },
                    { say: 'They have just hired, so correct the staff count by hand.', do: 'click', target: '[data-id="cell-employees"] input', pause: 200 },
                    { say: 'They have just hired, so correct the staff count by hand.', do: 'type', text: '64', pause: 500 },
                    { say: 'Save keeps the register\'s data and your correction.', do: 'click', target: 'text:Save', pause: 2000 },
                ],
            },
            suggestions: ['Add a Clear button that empties every field', 'Show the form\'s data as JSON under it with getData'],
        },
        {
            title: 'Messages of your own',
            text: 'Show warnings and notes of your own above the form\'s own errors.',
            example: 'messages',
            demo: {
                steps: [
                    { say: 'Alpine Ski House owes more than its limit, and your warning says by how much.', do: 'show', target: 'text:over the credit limit', pause: 1800 },
                    { say: 'Finance puts credit on hold, and a note joins the warning.', do: 'click', target: 'button[role=switch]', pause: 1000 },
                    { say: 'Two messages fold into one bar. Open it to read both.', do: 'click', target: 'text:Select to view them', pause: 1600 },
                    { say: 'Sales raises the limit to 40,000…', do: 'click', target: '[data-id="cell-creditlimit"] input', pause: 200 },
                    { say: 'Sales raises the limit to 40,000…', do: 'type', text: '40000', pause: 300 },
                    { say: '…and the warning goes. The note stays while credit is on hold.', do: 'click', target: '[data-id="cell-name"] input', pause: 1800 },
                    { say: 'Take credit off hold: nothing left to say.', do: 'click', target: 'button[role=switch]', pause: 1800 },
                ],
            },
            suggestions: ['Turn the warning into an error once the balance is twice the limit', 'Add a success message after every save'],
        },
    ],
}
