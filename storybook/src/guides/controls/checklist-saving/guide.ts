import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Checklist',
    title: 'Totals, saving and wording',
    lead: 'The checklist takes the grid\'s modules and the library\'s labels: add up a column under the list, let changes wait for Save, and say everything in your own words.',
    iconName: 'Save',
    imports: "import { Checklist, createAggregationModule, createEditingModule, LabelsProvider } from '@talxis/base-controls'",
    knowledge: ['checklist', 'grid', 'localization'],
    usedIn: ['Launch checklist'],
    sections: [
        {
            title: 'A total under the list',
            text: 'Add `createAggregationModule` and a sum on the provider. Every item has an estimate in hours, and the row under the list adds them up. Double-click an estimate and change it, or add an item and give it hours: the total follows.',
            example: 'totals',
            suggestions: ['Show the average estimate instead of the total', 'Add a Cost column with its own total'],
        },
        {
            title: 'Save when the user is ready',
            text: 'Pass `createEditingModule()` without auto-save and changes wait. Tick an item and rename another: Save and Discard changes show in the ribbon. Discard changes puts both back, Save keeps them. Deleting an item still happens at once.',
            example: 'save',
            suggestions: ['Ask before saving more than three changes', 'Show how many changes are waiting beside the ribbon'],
        },
        {
            title: 'In your own words',
            text: 'A `LabelsProvider` around the list changes its words. Here the list is a recipe: the empty row says Add a step..., and the cross asks whether to remove the step. Hover a check to see its new name.',
            example: 'wording',
            suggestions: ['Show the list in Czech', 'Call the new-item row Add an ingredient...'],
        },
    ],
}
