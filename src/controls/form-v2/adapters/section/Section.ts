import { EventEmitter } from "@talxis/client-libraries";
import type { IEventSubscriber } from "@core";
import type { IForm } from "../../runtime/interfaces";
import type { ITab } from "../tab/Tab";
import type { IFormControl } from "../control/Control";

/** What a section raises. */
export interface ISectionEvents {
    /** Fires when the section is shown or hidden. */
    onVisibleChanged: (visible: boolean) => void;
    /** Fires when the section's label changes. */
    onLabelChanged: (label: string) => void;
}

/** A titled group of controls. */
export interface ISection {
    readonly events: IEventSubscriber<ISectionEvents>;
    getName(): string;
    /** The tab the section is drawn in, if any. */
    getTab(): ITab | undefined;
    getLabel(): string | undefined;
    setLabel(label: string): void;
    isVisible(): boolean;
    /** Hides the section with CSS; its controls stay loaded. */
    setVisible(visible: boolean): void;
    getControls(): IFormControl[];
}

export interface ISectionParameters {
    name: string;
    form: IForm;
    tab?: ITab;
    label?: string;
    visible?: boolean;
}

export class Section implements ISection {
    public readonly events = new EventEmitter<ISectionEvents>();
    private _name: string;
    private _form: IForm;
    private _tab?: ITab;
    private _label?: string;
    private _visible: boolean;

    constructor(parameters: ISectionParameters) {
        this._name = parameters.name;
        this._form = parameters.form;
        this._tab = parameters.tab;
        this._label = parameters.label;
        this._visible = parameters.visible ?? true;
    }

    public getName(): string {
        return this._name;
    }

    public getTab(): ITab | undefined {
        return this._tab;
    }

    public getLabel(): string | undefined {
        return this._label;
    }

    public setLabel(label: string): void {
        this._label = label;
        this.events.dispatchEvent('onLabelChanged', label);
    }

    public isVisible(): boolean {
        return this._visible;
    }

    public setVisible(visible: boolean): void {
        if (this._visible === visible) {
            return;
        }
        this._visible = visible;
        this.events.dispatchEvent('onVisibleChanged', visible);
    }

    public getControls(): IFormControl[] {
        return this._form.controls.getAll().filter(control => control.getSection() === this);
    }
}
