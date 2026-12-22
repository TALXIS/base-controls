import type { IDatasetControlViewsStore } from '@talxis/frontend'
import { MemoryDataProvider, Operators, Type } from '@talxis/frontend/data'
import { COLUMNS, METADATA, TECHNICIANS, VISITS } from './visits'

const ALL = 'all'

//a view per technician, by the technician's number
const VIEWS = [
    { id: ALL, name: 'All visits today' },
    ...TECHNICIANS.map(technician => ({ id: `${technician.Value}`, name: `${technician.Label.split(' ')[0]}'s day` })),
]

export const loadVisits = async (): Promise<IDatasetControlViewsStore> => ({
    //a saved change is written into VISITS
    provider: new MemoryDataProvider({ dataSource: VISITS, columns: COLUMNS, metadata: METADATA }),
    getViews: async () => VIEWS,
    getView: async (viewId, provider) => {
        provider.setSorting([{ name: 'time', sortDirection: 0 }])
        if (viewId !== ALL) {
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'technician', conditionOperator: Operators.Equal.Value, value: viewId }] })
        }
        return { columns: COLUMNS }
    },
})
