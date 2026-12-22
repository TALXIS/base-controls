import dayjs from 'dayjs'
import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Ribbon',
    title: 'Extend it',
    lead: 'Add your command to a bar you did not write, or put a colour picker in its menu.',
    iconName: 'Puzzle',
    imports: "import { Ribbon, IRibbonCommand, IRibbonComponents, IUiCommand } from '@talxis/frontend'",
    knowledge: ['ribbon', 'extending', 'dataset-control'],
    usedIn: ['Store openings', 'Service visits'],
    sections: [
        {
            title: 'A command of your own',
            text: 'Add your button beside the ones a list already has.',
            example: 'hooks',
            demo: {
                steps: [
                    { say: 'The list brings Refresh by itself. Export to CSV beside it is a few lines of yours.', do: 'show', target: 'text:Export to CSV', pause: 2000 },
                    { say: 'The accountant wants these invoices in a spreadsheet. Run it.', do: 'click', target: 'text:Export to CSV', pause: 800 },
                    { say: 'There they are, ready to paste.', do: 'show', target: 'textarea', pause: 2400 },
                ],
            },
            suggestions: ['Put Export first', 'Export only the selected invoices'],
        },
        {
            title: 'Menus of your own',
            text: 'A menu can hold any UI, such as a colour picker or a calendar.',
            example: 'menus',
            demo: {
                steps: [
                    { say: 'The Leeds opening has become urgent. Give it a colour.', do: 'click', target: 'text:Colour', pause: 1000 },
                    { say: 'Red, so that everyone sees it.', do: 'click', target: '.ms-ContextualMenu button[title="Red"]', pause: 1400 },
                    { say: 'It is late as well. The calendar opens right in the bar.', do: 'click', target: 'text:Due date', pause: 1200 },
                    { say: 'Give it a new date: today.', do: 'click', target: `button[aria-label="${dayjs().format('D, MMMM, YYYY')}"]`, pause: 2000 },
                ],
            },
            suggestions: ['Add a Priority menu with High, Normal and Low as a choice group', 'Show the picked colour as the icon of the Colour command'],
        },
        {
            title: 'The bar on its own',
            text: 'Use the same bar as a toolbar, with buttons that stay pressed.',
            example: 'plain-ui',
            demo: {
                steps: [
                    { say: 'This sign goes in the shop window. Make it bold: the button stays pressed.', do: 'click', target: 'button[aria-label="Bold"]', pause: 1300 },
                    { say: 'Align is a menu with a tick at the current choice.', do: 'click', target: 'text:Align', pause: 1300 },
                    { say: 'Centre it.', do: 'click', target: 'text:Centre', pause: 1800 },
                ],
            },
            suggestions: ['Add Underline', 'Disable the toolbar while the text is read-only'],
        },
    ],
}
