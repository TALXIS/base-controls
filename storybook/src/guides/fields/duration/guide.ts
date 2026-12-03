import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Duration',
    lead: 'An input for how long something takes. The user types it in words, such as `2 hours`, or picks it from a list, and you get minutes back.',
    iconName: 'Timer',
    imports: "import { Duration } from '@talxis/base-controls'",
    knowledge: ['form', 'localization'],
    sections: [
        {
            title: 'A duration the user types or picks',
            text: 'Hand the minutes in as `value.raw`; the field writes them in words. It reports minutes when the user picks a choice or leaves the field.',
            example: 'basics',
            suggestions: ['Start with no duration', 'Add a button that clears the field'],
        },
        {
            title: 'Working days',
            text: 'With `HoursPerDay` at 8 a day is eight hours, so 3 days is 1440 minutes. The choices become working days.',
            example: 'working-days',
            suggestions: ['Make a working day 7.5 hours'],
        },
        {
            title: 'Your own choices',
            text: '`DurationOptions` takes a JSON array of minutes for the list. The user can still type any other duration.',
            example: 'presets',
            suggestions: ['Offer slots from 10 minutes to 1 hour in steps of 10'],
        },
        {
            title: 'Tell the user what is wrong',
            text: 'Check the reported minutes and hand back `errorMessage`. Text that is not a duration is reported as the text itself, so check for that too.',
            example: 'validation',
            suggestions: ['Allow workshops up to a whole day', 'Show the error only as a red outline'],
        },
        {
            title: 'Read only',
            text: 'Hand the field a copy of the context with `mode.isControlDisabled` set.',
            example: 'read-only',
        },
        {
            title: 'Words the user may type',
            text: 'The unit words the field understands are labels. Lay your own over them with a `LabelsProvider`, here short forms such as `h` and `m`.',
            example: 'unit-words',
            suggestions: ['Also accept the Czech words hodina and hodiny'],
        },
        {
            title: 'Change the drop-down underneath',
            text: 'The field draws a Fluent combo box. `onOverrideComponentProps` hands you its props; spread them and change some, here a hint while the field is empty and the minutes beside each choice.',
            example: 'customise',
            suggestions: ['Show the choices in bold', 'Make the list wider than the field with `dropdownWidth`'],
        },
    ],
}
