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
                highlights: [{ target: '.ag-row-pinned [col-id="estimate"]', label: 'The total' }],
                steps: [
                    { say: 'The machine takes longer.', do: 'doubleClick', target: 'cell:Install the coffee machine/estimate', pause: 500 },
                    { say: 'The machine takes longer.', do: 'type', text: '10', pause: 300 },
                    { say: 'The machine takes longer.', do: 'press', text: 'Enter', pause: 600 },
                    { say: 'The total follows.', do: 'show', target: '.ag-row-pinned [col-id="estimate"]', pause: 2200 },
                ],
            },
            suggestions: ['Show the average estimate instead of the total', 'Add a Cost column with its own total'],
        },
        {
            title: 'Save when ready',
            text: 'Changes wait for Save, and Discard changes puts them back.',
            example: 'save',
            demo: {
                highlights: [{ target: 'cell:Pack the kitchen/completed', label: 'Changes wait for Save' }],
                steps: [
                    { say: 'Tick two items.', do: 'click', target: 'cell:Pack the kitchen/completed', pause: 500 },
                    { say: 'Tick two items.', do: 'click', target: 'cell:Redirect the post/completed', pause: 900 },
                    { say: 'Save and Discard changes appear.', do: 'show', target: 'text:Save', pause: 1500 },
                    { say: 'Discard puts them back.', do: 'click', target: 'text:Discard changes', pause: 2200 },
                ],
            },
            suggestions: ['Ask before saving more than three changes', 'Show how many changes are waiting beside the ribbon'],
        },
        {
            title: 'In your own words',
            text: 'Labels change every word the list shows, here for a recipe.',
            example: 'wording',
            demo: {
                highlights: [{ target: 'text:Add a step...', label: 'Your own placeholder' }],
                steps: [
                    { say: 'The check has a new name.', do: 'hover', target: 'cell:Steam 150 ml of milk/completed', pause: 2200 },
                    { say: 'So does the empty row.', do: 'show', target: '.ag-row-pinned input', pause: 2000 },
                ],
            },
            suggestions: ['Show the list in Czech', 'Call the new-item row Add an ingredient...'],
        },
    ],
}
