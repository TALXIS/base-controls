import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Fields',
    title: 'Lookup',
    lead: 'probe',
    iconName: 'Search',
    imports: "import { Lookup } from '@talxis/base-controls'",
    knowledge: ['form'],
    sections: [
        { title: 'Pick a record', text: 'probe', example: 'basics' },
    ],
}
