import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Checklist',
    title: 'Totals, saving and wording',
    lead: 'Add a total under the list, hold changes until Save, and use your own words.',
    iconName: 'Save',
    imports: "import { Checklist, createAggregationModule, createEditingModule, LabelsProvider } from '@talxis/frontend'",
    knowledge: ['checklist', 'grid', 'localization'],
    usedIn: ['New starters'],
    sections: [
        {
            title: 'A total under the list',
            text: 'Add up a column under the list. The sum follows every change.',
            example: 'totals',
            demo: {
                steps: [
                    { say: 'The café has $10,000 for its fit-out, and $9,000 is planned.', do: 'show', target: 'text:$9,000.00', pause: 1600 },
                    { say: 'The plumber adds $1,500 to the coffee machine: make it 5,500.', do: 'doubleClick', target: 'cell:Install the coffee machine/cost', pause: 500 },
                    { say: 'The plumber adds $1,500 to the coffee machine: make it 5,500.', do: 'type', text: '5500', pause: 300 },
                    { say: 'The plumber adds $1,500 to the coffee machine: make it 5,500.', do: 'press', text: 'Enter', pause: 700 },
                    { say: '$10,500 is over the budget. Simpler menu boards for $100 will do.', do: 'show', target: 'text:$10,500.00', pause: 1800 },
                    { say: '$10,500 is over the budget. Simpler menu boards for $100 will do.', do: 'doubleClick', target: 'cell:Hang the menu boards/cost', pause: 500 },
                    { say: '$10,500 is over the budget. Simpler menu boards for $100 will do.', do: 'type', text: '100', pause: 300 },
                    { say: '$10,500 is over the budget. Simpler menu boards for $100 will do.', do: 'press', text: 'Enter', pause: 700 },
                    { say: 'Exactly $10,000 again.', do: 'show', target: 'text:$10,000.00', pause: 2000 },
                ],
            },
            suggestions: ['Show the average cost instead of the total', 'Add an Hours column with its own total'],
        },
        {
            title: 'Save when ready',
            text: 'Changes wait for Save, and Discard changes puts them back.',
            example: 'save',
            demo: {
                steps: [
                    { say: 'Moving day. Tick two jobs: nothing is saved yet.', do: 'click', target: 'cell:Pack the kitchen/completed', pause: 500 },
                    { say: 'Moving day. Tick two jobs: nothing is saved yet.', do: 'click', target: 'cell:Redirect the post/completed', pause: 500 },
                    { say: 'Moving day. Tick two jobs: nothing is saved yet.', do: 'show', target: 'text:Saved: nothing yet', pause: 1400 },
                    { say: 'The post is not redirected yet. Discard changes puts both back.', do: 'click', target: 'text:Discard changes', pause: 1600 },
                    { say: 'Tick only the kitchen, then Save.', do: 'click', target: 'cell:Pack the kitchen/completed', pause: 700 },
                    { say: 'Tick only the kitchen, then Save.', do: 'click', target: 'text:Save', pause: 1000 },
                    { say: 'Only the kitchen is saved.', do: 'show', target: 'text:Saved: Pack the kitchen', pause: 2000 },
                ],
            },
            suggestions: ['Ask before saving more than three changes', 'Show how many changes are waiting beside the ribbon'],
        },
        {
            title: 'In your own words',
            text: 'Change every word the list shows. Here it is a recipe with steps, not a list of items.',
            example: 'wording',
            demo: {
                steps: [
                    { say: 'A recipe, not a to-do list: the empty row asks for a step.', do: 'click', target: 'cell:Add a step.../name', pause: 500 },
                    { say: 'A recipe, not a to-do list: the empty row asks for a step.', do: 'type', text: 'Wipe the steam wand', pause: 300 },
                    { say: 'A recipe, not a to-do list: the empty row asks for a step.', do: 'press', text: 'Enter', pause: 1200 },
                    { say: 'Pull the shot and tick it off.', do: 'click', target: 'cell:Pull the shot for 28 seconds/completed', pause: 2200 },
                ],
            },
            suggestions: ['Show the list in Czech', 'Call the new-item row Add an ingredient...'],
        },
    ],
}
