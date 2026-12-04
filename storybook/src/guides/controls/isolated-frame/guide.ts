import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Isolated frame',
    lead: 'Runs a control in a frame of its own, so the page\'s CSS cannot reach it.',
    iconName: 'Shield',
    imports: "import { createIsolatedComponent } from '@talxis/base-controls'",
    knowledge: ['state-and-layout', 'dataset-control', 'grid'],
    sections: [
        {
            title: 'The page\'s CSS stays out',
            text: 'This page styles every div and button. The grid on the page breaks; the framed one does not.',
            example: 'page-css',
        },
    ],
}
