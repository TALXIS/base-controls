import { createUserQueriesModule, IDatasetControl, IUserQueriesStore, IUserQueryView } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'

//stands in for a table on your server
let views: { id: string; name: string; view: IUserQueryView }[] = [
    { id: 'london', name: 'London cover', view: {
        columns: [{ name: 'name' }, { name: 'role' }, { name: 'location' }, { name: 'holiday' }, { name: 'phone' }],
        data: { searchQuery: 'London', sorting: [{ name: 'holiday', sortDirection: 1 }] },
    } },
]

class ViewsStore implements IUserQueriesStore {
    public async getViews() { return views.map(({ id, name }) => ({ id, name })) }

    public async getView(viewId: string) { return views.find(({ id }) => id === viewId)!.view }

    public async createView(name: string, view: IUserQueryView) {
        const id = crypto.randomUUID()
        views = [...views, { id, name, view }]
        return id
    }

    public async updateView(viewId: string, view: IUserQueryView) {
        views = views.map(saved => saved.id === viewId ? { ...saved, view } : saved)
    }

    //what Manage views renames and deletes
    public createManageProvider() {
        const provider = new MemoryDataProvider({
            dataSource: views.map(({ id, name }) => ({ id, name })),
            columns: [{ name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, visualSizeFactor: 300 }],
            metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name' },
        })
        const store = () => {
            views = provider.getDataSource().map(({ id, name }) => ({ ...views.find(saved => saved.id === id)!, name }))
        }
        provider.addEventListener('onAfterRecordSaved', store)
        provider.addEventListener('onAfterRecordsDeleted', store)
        return provider
    }
}

export const userViews = createUserQueriesModule({ createStore: () => new ViewsStore() })

/** Saves the search and the order with a view, beside its columns. */
export const saveSearchWithViews = (control: IDatasetControl) => control.modules.observe('userQueries', userQueries => {
    const removers = [
        userQueries.saveWithView('searchQuery', () => control.provider.getSearchQuery(), (query, provider) => provider.setSearchQuery(query)),
        userQueries.saveWithView('sorting', () => control.provider.getSorting(), (sorting, provider) => provider.setSorting(sorting)),
    ]
    return () => removers.forEach(remove => remove())
})
