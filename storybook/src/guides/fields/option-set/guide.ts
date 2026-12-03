import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Option set',
    lead: 'A drop-down for picking one value from a fixed list, such as a stage, a status or a category. Each option has a number and a label, and you get the number back.',
    iconName: 'Dropdown',
    imports: "import { OptionSet } from '@talxis/base-controls'",
    knowledge: ['form', 'theming'],
    usedIn: ['Account form', 'Store openings', 'Office move plan'],
    sections: [
        {
            title: 'Pick one option',
            text: 'List the options in `value.attributes.Options`, each with a `Value`, a `Label` and a `Color`. The field reports the `Value` the user picks to `onNotifyOutputChanged` straight away.',
            example: 'basics',
            suggestions: ['Add a Negotiation stage between Proposal and Won', 'Let the user type to find a stage'],
        },
        {
            title: 'Options in colour',
            text: '`EnableOptionSetColors` draws the chosen option and the list in each option\'s `Color`.',
            example: 'colours',
            suggestions: ['Use softer colours'],
        },
        {
            title: 'Tell the user what is wrong',
            text: 'Hand back `errorMessage` when the choice is not right; here the stage is required. `EnableDeleteButton` adds a button that clears the choice.',
            example: 'validation',
            suggestions: ['Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set. The list no longer opens.',
            example: 'read-only',
        },
        {
            title: 'Options the user cannot pick',
            text: 'The field draws a Fluent combo box. `onOverrideComponentProps` hands you its props; spread them and change the `options`, here to turn two of them off.',
            example: 'customise',
            suggestions: ['Hide Lost from the list', 'Show the options in bold'],
        },
    ],
}
