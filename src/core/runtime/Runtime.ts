import type { IServiceLocator } from "../services";
import { IRuntimeModule, ModuleLoader } from "../modules";
import { IRuntimeLifecycle, RuntimeLifecycle } from "./RuntimeLifecycle";
import { IRuntimeExecutor, RuntimeExecutor } from "./RuntimeExecutor";
import { IRuntimeLoading, RuntimeLoading } from "./RuntimeLoading";
import { IRuntimeNotifications, RuntimeNotifications } from "./RuntimeNotifications";

/** What every runtime offers the code that uses it; a control's public interface extends this. */
export interface IRuntime {
    readonly lifecycle: IRuntimeLifecycle;
    /** What the runtime waits on; its host covers it with an overlay while shown. */
    readonly loading: IRuntimeLoading;
    /** Runs operations that may throw; its host shows their failures. */
    readonly executor: IRuntimeExecutor;
    execute: IRuntimeExecutor['execute'];
    /** The messages its notification bar shows; there from `onSetup` on, drawn or not. */
    readonly notifications: IRuntimeNotifications;
}

/** What a runtime is built on: its lifecycle, loading, executor, notifications and modules. */
export abstract class Runtime<TModuleMap extends object = {}, THost = IRuntime> implements IRuntime {
    private _moduleLoader = new ModuleLoader<TModuleMap, THost>();
    public readonly lifecycle = new RuntimeLifecycle({ onInit: () => this._init(), onDestroy: () => this._destroy() });
    public readonly loading = new RuntimeLoading({ lifecycle: this.lifecycle });
    public readonly executor = new RuntimeExecutor({ loading: this.loading });
    public readonly execute = this.executor.execute.bind(this.executor);
    public readonly notifications: IRuntimeNotifications = new RuntimeNotifications();

    /** The modules this mount loaded, by name. */
    public get modules(): IServiceLocator<TModuleMap> {
        return this._moduleLoader.modules;
    }

    /** The modules to load on every mount, before `onInit`. */
    protected getModules(): IRuntimeModule<TModuleMap, keyof TModuleMap, THost>[] {
        return [];
    }

    /** Prepares the control before it is drawn, once its modules have loaded. */
    protected abstract onInit(): Promise<void>;
    /** Releases what the runtime holds, after `onDestroyed` and its modules have gone. */
    protected abstract onDestroy(): void;

    private async _init(): Promise<void> {
        //a runtime is its own modules' host
        await this._moduleLoader.load(this.getModules(), this as unknown as THost);
        if (!this.lifecycle.isDestroyed()) {
            await this.onInit();
        }
    }

    private _destroy(): void {
        this._moduleLoader.destroy();
        this.onDestroy();
    }
}
