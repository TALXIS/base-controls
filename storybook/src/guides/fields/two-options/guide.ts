import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Two options',
    lead: 'A switch for a yes or no value, such as consent, a status or a flag. Each side has its own label, and you get `true` or `false` back.',
    iconName: 'ToggleRight',
    imports: "import { TwoOptions } from '@talxis/base-controls'",
    knowledge: ['form', 'theming', 'localization'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A switch for yes or no',
            text: 'Hand the value in as `value.raw`, with the labels of `Value` 0 and 1 in `attributes.Options`. Each flip reports `true` or `false` to `onNotifyOutputChanged`.',
            example: 'basics',
            suggestions: ['Show a note under the switch when emails are not allowed'],
        },
        {
            title: 'Two options in colour',
            text: 'With `EnableOptionSetColors` the field becomes a drop-down that shows each option in its `Color`.',
            example: 'colours',
            suggestions: ['Make Inactive red'],
        },
        {
            title: 'Read only',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set. The switch can no longer be flipped.',
            example: 'read-only',
        },
        {
            title: 'Yes and No in your language',
            text: 'An option without a label says Yes or No. Those words are labels, so a `LabelsProvider` translates them.',
            example: 'labels',
            suggestions: ['Say Oui and Non instead'],
        },
    ],
}
