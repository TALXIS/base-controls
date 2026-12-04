import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Forms from Dataverse FormXml',
    lead: 'Draws a Dataverse FormXml and runs your Dataverse form scripts, with no Dataverse behind it.',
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
                highlights: [{ target: '[data-id="cell-description"]', label: 'Shown and required by the script' }],
                steps: [
                    { say: 'Credit is on hold, so the script shows Reason and requires it.', do: 'show', target: '[data-id="cell-description"]' },
                    { say: 'Take credit off hold: Reason goes.', do: 'click', target: 'button[role=switch]', pause: 1500 },
                    { say: 'Back on hold: Reason is back.', do: 'click', target: 'button[role=switch]', pause: 1200 },
                    { say: 'Save with no reason: the form stops it.', do: 'click', target: 'text:Save', pause: 2500 },
                ],
            },
            suggestions: ['Show a form notification while credit is on hold', 'Lock the phone number while credit is on hold'],
        },
        {
            title: 'Check the save',
            text: 'A Dataverse save handler refuses a website without https:// and says why.',
            example: 'save-check',
            demo: {
                highlights: [{ target: '[data-id="cell-websiteurl"]', label: 'Not https://' }],
                steps: [
                    { say: 'Save: the script refuses the http:// website.', do: 'click', target: 'text:Save', pause: 2000 },
                    { say: 'Fix the website…', do: 'click', target: '[data-id="cell-websiteurl"] input', pause: 300 },
                    { say: 'Fix the website…', do: 'type', text: 'https://fabrikam.example', pause: 300 },
                    { say: 'Fix the website…', do: 'press', text: 'Tab', pause: 600 },
                    { say: 'Save again: it goes through.', do: 'click', target: 'text:Save', pause: 2500 },
                ],
            },
            suggestions: ['Also refuse a phone number without a country code', 'Clear the notification as soon as the website changes'],
        },
    ],
}
