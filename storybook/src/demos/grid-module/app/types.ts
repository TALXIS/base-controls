import type { IEventSubscriber } from '@talxis/base-controls'

export interface IUnsavedChangesEvents {
    /** Fires when a deal gains or loses unsaved changes. */
    onCountChanged: (count: number) => void
}

/** What useGridModule('unsavedChanges') returns. */
export interface IUnsavedChanges {
    getCount(): number
    readonly events: IEventSubscriber<IUnsavedChangesEvents>
}

//names each module for TypeScript, with what its onLoad returns
declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        unsavedChanges: IUnsavedChanges
        closedDeals: void
    }
}
