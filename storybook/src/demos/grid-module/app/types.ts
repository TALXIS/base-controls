//names each module and what its onLoad returns
export interface IUnsavedChanges {
    getCount(): number
    subscribe(listener: (count: number) => void): () => void
}

declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        unsavedChanges: IUnsavedChanges
        //its onLoad returns nothing
        closedDeals: void
    }
}
