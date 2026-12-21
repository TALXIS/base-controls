import { EventEmitter } from "@talxis/client-libraries";
import { IEventSubscriber, ServiceRegistry } from "@core";
import type { ITab } from "../tab/Tab";

/** What the form's tabs raise. */
export interface ITabsEvents {
    /** Fires when another tab is opened. */
    onActiveTabChanged: (tab: ITab) => void;
    /** Fires when a tab is drawn. */
    onTabAdded: (tab: ITab) => void;
    /** Fires when a tab is no longer drawn. */
    onTabRemoved: (tab: ITab) => void;
}

/** The form's tabs: finding them, and which one is open. */
export interface ITabs {
    readonly events: IEventSubscriber<ITabsEvents>;
    /** The tabs drawn, by name. */
    readonly parts: ServiceRegistry<{ [name: string]: ITab }>;
    /** @throws While no tab of that name is drawn. */
    get(name: string): ITab;
    find(name: string): ITab | undefined;
    /** In the order they are drawn. */
    getAll(): ITab[];
    /** The tab opened, or the first visible one until one is. */
    getActive(): ITab | undefined;
    /** Opens the tab, keeping the one it leaves drawn. */
    setActive(name: string): void;
    /** Raises `onTabAdded` now and `onTabRemoved` when the returned detach is called. */
    attach(tab: ITab): () => void;
}

export class Tabs implements ITabs {
    public readonly events = new EventEmitter<ITabsEvents>();
    public readonly parts = new ServiceRegistry<{ [name: string]: ITab }>();
    private _activeName?: string;

    public get(name: string): ITab {
        return this.parts.get(name);
    }

    public find(name: string): ITab | undefined {
        return this.parts.find(name);
    }

    public getAll(): ITab[] {
        return this.parts.getAll();
    }

    public getActive(): ITab | undefined {
        const active = this._activeName === undefined ? undefined : this.parts.find(this._activeName);
        return active ?? this.getAll().find(tab => tab.isVisible());
    }

    public setActive(name: string): void {
        const previous = this.getActive();
        this._activeName = name;
        const active = this.parts.find(name);
        if (!active || active === previous) {
            return;
        }
        previous?.load();
        active.load();
        this.events.dispatchEvent('onActiveTabChanged', active);
    }

    public attach(tab: ITab): () => void {
        this.events.dispatchEvent('onTabAdded', tab);
        return () => this.events.dispatchEvent('onTabRemoved', tab);
    }

    public destroy(): void {
        this.parts.destroy();
        this.events.clearEventListeners();
    }
}
