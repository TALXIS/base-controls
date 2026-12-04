import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Dataset control',
    title: 'Layout of your own',
    lead: 'The control fits whatever room it gets, from a wide page to a phone, and its body can draw each view in its own way. Your own parts sit beside the built-in ones and follow the same layout.',
    iconName: 'GridViewSmall',
    imports: "import { DatasetControl, useDatasetControl, useDataProviderEvents } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'state-and-layout', 'grid'],
    usedIn: ['Store openings', 'Trip planner'],
    sections: [
        {
            title: 'A list that fits a narrow screen',
            text: 'When the header\'s parts no longer fit on one line, they turn compact. Drag the slider to the left: Refresh, Export and Edit columns become icons and the search box becomes a button that opens it. Export is your own part, drawn with `DatasetControl.Ui.Header.Button`, and turns compact with the rest.',
            example: 'narrow',
            suggestions: ['Leave Edit columns out on narrow screens', 'Add a Print button beside Export'],
        },
        {
            title: 'A board for one view, a grid for another',
            text: 'A view can carry `data` of your own, read back with `useDatasetControl().getView()`. Board by status draws the tickets as cards in a lane per status, and All tickets draws a grid. Switch between them, and search for "Contoso" on the board.',
            example: 'board',
            suggestions: ['Add a view that shows the tickets as a board by priority', 'Show the date each ticket was opened on its card'],
        },
    ],
}
