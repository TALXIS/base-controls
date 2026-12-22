import type { IDatasetControlViewsStore } from '@talxis/frontend'
import { COLUMNS, createTicketsProvider } from './tickets'

/** What a view draws the tickets with. */
export interface ITicketViewData {
    ui: 'board' | 'list'
}

export const loadTickets = async (): Promise<IDatasetControlViewsStore<ITicketViewData>> => ({
    provider: createTicketsProvider(),
    getViews: async () => [{ id: 'board', name: 'Board' }, { id: 'list', name: 'List' }],
    getView: async (viewId, provider) => {
        provider.setSorting([{ name: 'due', sortDirection: 0 }])
        return { columns: COLUMNS, data: { ui: viewId as ITicketViewData['ui'] } }
    },
})
