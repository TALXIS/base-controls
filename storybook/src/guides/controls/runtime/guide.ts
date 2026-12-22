import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Runtime',
    lead: 'Every control has a runtime: the object your own code uses to steer it and to listen to it.',
    iconName: 'SyncStatus',
    imports: "import { DatasetControl, IDatasetControl, IGrid } from '@talxis/frontend'",
    knowledge: ['own-control', 'dataset-control', 'grid', 'extending'],
    usedIn: ['Store openings', 'Sales pipeline'],
    sections: [
        {
            title: 'Buttons of your own steer a list',
            text: 'Page, search and switch views from anywhere in your app.',
            example: 'drive',
            demo: {
                highlights: [{ target: 'text:page 1 of 4', label: 'Your text, read from the list' }],
                steps: [
                    { say: 'These buttons belong to your page, not to the list. Turn the page.', do: 'click', target: 'text:Next page', pause: 1400 },
                    { say: 'The list moves on, and your text says where it is.', do: 'show', target: 'text:page 2 of 4', pause: 1600 },
                    { say: 'Contoso is on the phone: one button finds their shipments.', do: 'click', target: 'text:Find Contoso', pause: 2200 },
                    { say: 'Then the morning check: show only what is late.', do: 'click', target: 'text:Delayed only', pause: 1600 },
                    { say: 'The list switched its view, and your text names it.', do: 'show', target: 'text:Delayed shipments, page', pause: 2000 },
                ],
            },
            suggestions: ['Add a Previous page button', 'Show how many shipments the view holds beside the page number'],
        },
        {
            title: 'Details beside a list',
            text: 'Listen to the grid inside a control, and show the row the user clicks.',
            example: 'children',
            demo: {
                steps: [
                    { say: 'Who runs logistics? Click Marta…', do: 'click', target: 'cell:Marta Nowak/role', pause: 1400 },
                    { say: '…and your own card shows where to reach her.', do: 'show', target: 'text:extension 114', pause: 2000 },
                    { say: 'Another click, another person.', do: 'click', target: 'cell:Chloé Martin/role', pause: 2000 },
                ],
            },
            suggestions: ['Show the people the user ticks in place of the clicked one', 'Show the first person when the page opens'],
        },
        {
            title: 'A slow job on the list',
            text: 'The list is covered while your code runs, and a message says how it went.',
            example: 'execute',
            demo: {
                steps: [
                    { say: 'The courier comes at 14:00, and two orders are ticked. Pack them.', do: 'click', target: 'text:Pack 2 orders', pause: 300 },
                    { say: 'Your code is at work. Nobody can change the orders meanwhile.', do: 'show', target: 'text:Packing 2 orders', pause: 1400 },
                    { say: 'Both are packed, and the message confirms the pickup.', do: 'show', target: 'text:Packed 2 orders', pause: 2400 },
                ],
            },
            suggestions: ['Ask "Pack these orders?" before packing them', 'Add a button that marks the selected orders as shipped'],
        },
        {
            title: 'When a service is down',
            text: 'A control that cannot load offers Try again, and your page can say what that means.',
            example: 'failures',
            demo: {
                steps: [
                    { say: 'The rates service is down. Your page knows, and warns before anyone pays.', do: 'show', target: 'text:No payments today', pause: 2200 },
                    { say: 'The service is back.', do: 'click', target: 'button[role=switch]', pause: 1000 },
                    { say: 'Try again: the invoices are there, and the warning is gone.', do: 'click', target: 'text:Try again', pause: 2600 },
                ],
            },
            suggestions: ['Try again on its own after five seconds', 'Make the invoices fail as well'],
        },
    ],
}
