import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Checklist',
    title: 'Totals, saving and wording',
    lead: 'Add a total under the list, hold changes until Save, and use your own words.',
    iconName: 'Save',
    imports: "import { Checklist, createAggregationModule, createEditingModule, LabelsProvider } from '@talxis/base-controls'",
    knowledge: ['checklist', 'grid', 'localization'],
    usedIn: ['Launch checklist'],
    sections: [
        {
            title: 'A total under the list',
            text: 'A sum under the list adds up every item\'s hours as they change.',
            example: 'totals',
            demo: {
                highlights: [{ target: 'text:Sum', label: 'The total' }],
                steps: [
                    { say: 'The fit-out is 37 hours. The coffee machine needs plumbing: make it 10.', do: 'doubleClick', target: 'cell:Install the coffee machine/estimate', pause: 500 },
                    { say: 'The fit-out is 37 hours. The coffee machine needs plumbing: make it 10.', do: 'type', text: '10', pause: 300 },
                    { say: 'The fit-out is 37 hours. The coffee machine needs plumbing: make it 10.', do: 'press', text: 'Enter', pause: 700 },
                    { say: 'The total follows at once: 43 hours.', do: 'show', target: 'text:Sum', pause: 2000 },
                    { say: 'The menu boards are quicker than planned.', do: 'doubleClick', target: 'cell:Hang the menu boards/estimate', pause: 500 },
                    { say: 'The menu boards are quicker than planned.', do: 'type', text: '1', pause: 300 },
                    { say: 'The menu boards are quicker than planned.', do: 'press', text: 'Enter', pause: 2200 },
                ],
            },
            suggestions: ['Show the average estimate instead of the total', 'Add a Cost column with its own total'],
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
            text: 'Labels change every word the list shows, here for a recipe.',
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
