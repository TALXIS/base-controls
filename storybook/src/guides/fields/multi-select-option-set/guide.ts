import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Multi-select option set',
    lead: 'A drop-down for picking any number of values from a fixed list, such as delivery days or interests. Each option has a number and a label, and you get the numbers back.',
    iconName: 'MultiSelect',
    imports: "import { MultiSelectOptionSet } from '@talxis/base-controls'",
    knowledge: ['form', 'theming'],
    sections: [
        {
            title: 'Pick several options',
            text: 'List the options in `value.attributes.Options`. Each tick or untick reports the `Value` of every chosen option to `onNotifyOutputChanged`.',
            example: 'basics',
            suggestions: ['Start with every weekday chosen', 'Show the chosen day names under the field'],
        },
        {
            title: 'Options as coloured pills',
            text: '`EnableOptionSetColors` draws each chosen option as a pill in its `Color`.',
            example: 'colours',
            suggestions: ['Give every day its own colour'],
        },
        {
            title: 'Tell the user what is wrong',
            text: 'Check the reported values and hand back `errorMessage`. `EnableDeleteButton` adds a button that clears every choice.',
            example: 'validation',
            suggestions: ['Require exactly two days', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set. The list no longer opens.',
            example: 'read-only',
        },
        {
            title: 'Shortcuts in the list',
            text: 'The field draws a Fluent combo box. `onOverrideComponentProps` hands you its props; here `onRenderLowerContent` adds buttons under the options that set the value for you.',
            example: 'customise',
            suggestions: ['Add a Weekend button', 'Close the list after a shortcut is used'],
        },
    ],
}
