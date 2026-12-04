import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    title: 'Dataset control',
    lead: 'The frame around a list of records. It loads them from a data provider and adds views, search, paging and commands around whatever draws them, such as a grid, a checklist or a map. Use it for every list.',
    iconName: 'Table',
    imports: "import { DatasetControl, ClientSideGrid } from '@talxis/base-controls'",
    knowledge: ['dataset-control', 'data-providers', 'state-and-layout', 'grid'],
    usedIn: ['Store openings', 'Sales pipeline', 'Trip planner', 'Launch checklist'],
    sections: [
        {
            title: 'A list of your records',
            text: '`onLoad` returns a data provider, here a `MemoryDataProvider` over an array. `DatasetControl.Body` holds what draws the records: a `ClientSideGrid`.',
            example: 'basics',
            suggestions: ['Add a column for the ticket number', 'Sort the tickets by the date they were opened, oldest first'],
        },
        {
            title: 'Arrange the parts around the records',
            text: 'Place the parts in the header and footer, `Start` on the left and `End` on the right. Your own components go there too: the selection count reads the provider with `useDataProviderEvents`. Tick a few tickets, search, open Edit columns or dismiss the message.',
            example: 'layout',
            suggestions: ['Show how many of the selected tickets are high priority', 'Make the message a warning'],
        },
        {
            title: 'Pick up where the user left off',
            text: 'With a `stateKey` the control keeps its search, sorting, page and selection in the nearest `StateProvider`. Search, sort or move to page 2, close the list and open it again.',
            example: 'state',
            suggestions: ['Keep the state in localStorage so it survives a page reload', 'Keep the grid\'s scroll position too'],
        },
        {
            title: 'When the list cannot load',
            text: 'When `onLoad` throws, the control shows the error\'s message in place of the list, with Details and Try again. The service starts down here: press Details to read the error\'s `cause`, then Try again. Switch the service up and press Try again once more.',
            example: 'load-fails',
            suggestions: ['Try once more by itself before showing the error', 'Say the service is down for maintenance until 6 pm'],
        },
    ],
}
