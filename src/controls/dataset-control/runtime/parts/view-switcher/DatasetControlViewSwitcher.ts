import type { IContextualMenuItem } from "@fluentui/react";
import { HookRegistry, IHookPoint } from "@core";
import { IDatasetControlServiceRegistry, IDatasetControlView } from "../../interfaces";

/** A hook over the actions under the views, which it adds to or changes in place. */
export type ViewSwitcherCommandsHook = (commands: IContextualMenuItem[]) => void;

export interface IDatasetControlViewSwitcherParameters {
    services: IDatasetControlServiceRegistry;
    /** Offers Set as default for the views `onLoad`'s store listed. */
    enableSetDefault?: boolean;
}

export interface IDatasetControlViewSwitcherHooks {
    /** The actions under the views. */
    readonly commands: IHookPoint<ViewSwitcherCommandsHook>;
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
        commands: new HookRegistry<ViewSwitcherCommandsHook>(),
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

    //the user queries module's own flag decides for its views
    public canSetDefault(viewId: string): boolean {
        const view = this.getViews().find(view => view.id === viewId);
        if (!view || view.default) {
            return false;
        }
        const userQueries = this._services.get('runtime').modules.find('userQueries');
        return userQueries?.hasView(viewId) ? userQueries.isSetDefaultEnabled() : this._enableSetDefault;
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
                if (userQueries?.isSetDefaultEnabled()) {
                    await userQueries.setDefaultView(undefined);
                }
            }
            this.getViews().forEach(view => {
                view.default = view.id === viewId;
            });
        }, { loading: { show: false }, error: { rethrow: false } });
    }

    /** The actions with what the hooks added to them. */
    public getCommands(commands: IContextualMenuItem[]): IContextualMenuItem[] {
        const result = [...commands];
        this.hooks.commands.apply(result);
        return result;
    }
}
