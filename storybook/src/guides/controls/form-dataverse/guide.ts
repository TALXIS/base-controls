import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Forms from Dataverse FormXml',
    lead: 'Draws a Dataverse FormXml and runs its form scripts, with no Dataverse behind it.',
    iconName: 'Code',
    imports: "import { XrmForm, IXrmFormContext, createMemoryRecord } from '@talxis/base-controls'",
    knowledge: ['form'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'Show and require a field',
            text: 'A Dataverse script shows and requires Reason while credit is on hold.',
            example: 'show-and-require',
            demo: {
                steps: [
                    { say: 'Litware is on credit hold, so the script shows Reason and requires it.', do: 'show', target: '[data-id="cell-description"]', pause: 1700 },
                    { say: 'Save with no reason: the form stops it.', do: 'click', target: 'text:Save', pause: 1800 },
                    { say: 'Say why.', do: 'click', target: '[data-id="cell-description"] textarea', pause: 200 },
                    { say: 'Say why.', do: 'type', text: 'Two invoices are 90 days late.', pause: 300 },
                    { say: 'Save again: it goes through.', do: 'click', target: 'text:Save', pause: 1600 },
                    { say: 'Once they pay, take credit off hold: the script hides Reason.', do: 'click', target: 'button[role=switch]', pause: 2000 },
                ],
            },
            suggestions: ['Show a form notification while credit is on hold', 'Lock the phone number while credit is on hold'],
        },
        {
            title: 'Check the save',
            text: 'A Dataverse save handler refuses a website without https:// and says why.',
            example: 'save-check',
            demo: {
                steps: [
                    { say: 'Save Fabrikam as it is.', do: 'click', target: 'text:Save', pause: 1000 },
                    { say: 'The script\'s save handler refuses http:// and sets a form notification.', do: 'show', target: '.ms-MessageBar', pause: 2000 },
                    { say: 'Make the website secure.', do: 'click', target: '[data-id="cell-websiteurl"] input', pause: 200 },
                    { say: 'Make the website secure.', do: 'type', text: 'https://fabrikam.example', pause: 300 },
                    { say: 'Save again: the handler lets it through and clears its notification.', do: 'click', target: 'text:Save', pause: 2400 },
                ],
            },
            suggestions: ['Also refuse a phone number without a country code', 'Clear the notification as soon as the website changes'],
        },
    ],
}
