import type { IUiCommand } from "@ui/slots";
import { HookRegistry, IHookPoint, IServiceRegistry, ServiceRegistry } from "@core";
import type { IDatasetControl, IDatasetControlView } from "../../runtime/interfaces";

/** A hook over the actions under the views, which it adds to or changes in place. */
export type ViewSwitcherCommandsHook = (commands: IUiCommand[]) => void;

export interface IViewSwitcherParameters {
    datasetControl: IDatasetControl;
}

/** What a drawn `DatasetControl.ViewSwitcher` hands the switcher. */
export interface IViewSwitcherAdapterParameters {
    /** Offers Set as default for the views `onLoad`'s store listed. */
    enableSetDefault?: boolean;
}

/** What reaches the switcher after it is built. */
export interface IViewSwitcherServiceMap {
    /** The drawn adapter's latest parameters. */
    parameters: () => IViewSwitcherAdapterParameters;
}

export interface IViewSwitcherHooks {
    /** The actions under the views. */
    readonly commands: IHookPoint<ViewSwitcherCommandsHook>;
}

/** The control's views, and switching between them. */
export interface IViewSwitcher {
    readonly services: IServiceRegistry<IViewSwitcherServiceMap>;
    /** The views of this mount, from the control's `onLoad`. */
    getViews(): IDatasetControlView[];
    /** `undefined` when the loaded view is not among the views. */
    getView(): IDatasetControlView | undefined;
    /** Loads the control for the view. */
    select(viewId: string): void;
    /** Whether the drawn adapter offers Set as default; throws while none is drawn. */
    isSetDefaultEnabled(): boolean;
    /** Whether the view can be made the user's default. */
    canSetDefault(viewId: string): boolean;
    /** Makes the view the user's default through the store. */
    setDefault(viewId: string): Promise<void>;
    /** The actions with what the hooks added to them. */
    getCommands(commands: IUiCommand[]): IUiCommand[];
    readonly hooks: IViewSwitcherHooks;
}

export class ViewSwitcher implements IViewSwitcher {
    private _datasetControl: IDatasetControl;
    public readonly services = new ServiceRegistry<IViewSwitcherServiceMap>();
    public readonly hooks = {
        commands: new HookRegistry<ViewSwitcherCommandsHook>(),
    };

    constructor(parameters: IViewSwitcherParameters) {
        this._datasetControl = parameters.datasetControl;
    }

    public getViews(): IDatasetControlView[] {
        return this._datasetControl.getViews();
    }

    public getView(): IDatasetControlView | undefined {
        const viewId = this._datasetControl.getViewId();
        return this.getViews().find(view => view.id === viewId);
    }

    public select(viewId: string): void {
        if (viewId !== this._datasetControl.getViewId()) {
            this._datasetControl.loadView(viewId);
        }
    }

    public isSetDefaultEnabled(): boolean {
        return this.services.get('parameters')().enableSetDefault ?? false;
    }

    //the user queries module's own flag decides for its views
    public canSetDefault(viewId: string): boolean {
        const view = this.getViews().find(view => view.id === viewId);
        if (!view || view.default) {
            return false;
        }
        const userQueries = this._datasetControl.modules.find('userQueries');
        return userQueries?.hasView(viewId) ? userQueries.isSetDefaultEnabled() : this.isSetDefaultEnabled();
    }

    public async setDefault(viewId: string): Promise<void> {
        const userQueries = this._datasetControl.modules.find('userQueries');
        await this._datasetControl.execute(async () => {
            if (userQueries?.hasView(viewId)) {
                await userQueries.setDefaultView(viewId);
            }
            else {
                await this._datasetControl.store.setDefaultView!(viewId);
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
    public getCommands(commands: IUiCommand[]): IUiCommand[] {
        const result = [...commands];
        this.hooks.commands.apply(result);
        return result;
    }
}
