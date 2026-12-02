import type { IContextualMenuItem } from "@fluentui/react";
import { HookRegistry, IHookPoint } from "@core";
import { IDatasetControlServiceRegistry, IDatasetControlView } from "../../interfaces";

/** A hook over the switcher's menu, which it adds to or changes in place; it runs after the views are listed. */
export type ViewSwitcherItemsHook = (items: IContextualMenuItem[]) => void;

export interface IDatasetControlViewSwitcherParameters {
    services: IDatasetControlServiceRegistry;
    /** Offers Set as default for the open view when the store has `setDefaultView`. */
    enableSetDefault?: boolean;
}

export interface IDatasetControlViewSwitcherHooks {
    /** The switcher's menu. */
    readonly items: IHookPoint<ViewSwitcherItemsHook>;
}

/** The control's views, and switching between them. */
export interface IDatasetControlViewSwitcher {
    /** The views of this mount, from the control's `onLoad`. */
    getViews(): IDatasetControlView[];
    /** `undefined` when the loaded view is not among the views. */
    getView(): IDatasetControlView | undefined;
    /** Loads the control for the view. */
    select(viewId: string): void;
    isSetDefaultEnabled(): boolean;
    /** Whether the view can be made the user's default. */
    canSetDefault(viewId: string): boolean;
    /** Makes the view the user's default through the store. */
    setDefault(viewId: string): Promise<void>;
    readonly hooks: IDatasetControlViewSwitcherHooks;
}

export class DatasetControlViewSwitcher implements IDatasetControlViewSwitcher {
    private _services: IDatasetControlServiceRegistry;
    private _enableSetDefault: boolean;
    public readonly hooks = {
        items: new HookRegistry<ViewSwitcherItemsHook>(),
    };

    constructor(parameters: IDatasetControlViewSwitcherParameters) {
        this._services = parameters.services;
        this._enableSetDefault = parameters.enableSetDefault ?? false;
    }

    public getViews(): IDatasetControlView[] {
        return this._services.get('runtime').getViews();
    }

    public getView(): IDatasetControlView | undefined {
        const viewId = this._services.get('runtime').getViewId();
        return this.getViews().find(view => view.id === viewId);
    }

    public select(viewId: string): void {
        const runtime = this._services.get('runtime');
        if (viewId !== runtime.getViewId()) {
            runtime.loadView(viewId);
        }
    }

    public isSetDefaultEnabled(): boolean {
        return this._enableSetDefault;
    }

    //the store that listed the view keeps it
    public canSetDefault(viewId: string): boolean {
        const view = this.getViews().find(view => view.id === viewId);
        if (!view || view.default) {
            return false;
        }
        const userQueries = this._services.get('runtime').modules.find('userQueries');
        return userQueries?.hasView(viewId) ? userQueries.canSetDefaultView() : !!this._services.get('store').setDefaultView;
    }

    public async setDefault(viewId: string): Promise<void> {
        const runtime = this._services.get('runtime');
        const userQueries = runtime.modules.find('userQueries');
        await runtime.execute(async () => {
            if (userQueries?.hasView(viewId)) {
                await userQueries.setDefaultView(viewId);
            }
            else {
                await this._services.get('store').setDefaultView!(viewId);
                //a host view becomes the default only once the user's own default is cleared
                if (userQueries?.canSetDefaultView()) {
                    await userQueries.setDefaultView(undefined);
                }
            }
            this.getViews().forEach(view => {
                view.default = view.id === viewId;
            });
        }, { loading: { show: false }, error: { rethrow: false } });
    }

    /** The menu with what the hooks added to it. */
    public getItems(items: IContextualMenuItem[]): IContextualMenuItem[] {
        const result = [...items];
        this.hooks.items.apply(result);
        return result;
    }
}
