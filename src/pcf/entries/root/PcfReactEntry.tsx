import { createElement } from 'react';
import ReactDOM from 'react-dom';
import type { IIsolatedComponentProps } from '@controls/isolated-frame';
import type { IPcfFrameProps, PcfFrameHost } from './PcfFrame';
import { getPcfFrameStyles } from './styles';

/** The inputs every `PcfEntry` reads. */
export interface IPcfEntryInputs {
    /** The frame's height, or `100%` to fill the form section. */
    Height?: ComponentFramework.PropertyTypes.StringProperty;
}

export interface IPcfEntryParameters<TProps extends IPcfFrameProps = IPcfFrameProps> {
    /** Made by `createPcfFrame` at module level. */
    frame: PcfFrameHost<TProps>;
    /** The iframe's title, read by assistive technology. */
    title: string;
}

/** Renders a PCF's frame and keeps its state for the session. */
export class PcfEntry<TInputs extends IPcfEntryInputs, TProps extends IPcfFrameProps = IPcfFrameProps> implements ComponentFramework.StandardControl<TInputs, Record<string, never>> {
    protected context!: ComponentFramework.Context<TInputs>;
    protected container!: HTMLDivElement;
    protected state: ComponentFramework.Dictionary = {};
    private _parameters: IPcfEntryParameters<TProps>;

    constructor(parameters: IPcfEntryParameters<TProps>) {
        this._parameters = parameters;
    }

    public init(context: ComponentFramework.Context<TInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this.context = context;
        this.container = container;
        this.state = state ?? {};
        container.classList.add(getPcfFrameStyles().container);
    }

    public updateView(context: ComponentFramework.Context<TInputs>): void {
        this.context = context;
        const height = context.parameters.Height?.raw?.trim() || undefined;
        const props = {
            ...this.getFrameProps(context),
            context,
            height,
            state: this.state,
            isUnsavedRecord: this.isUnsavedRecord(context),
            frame: { height, title: this._parameters.title, className: height === '100%' ? getPcfFrameStyles().frame : undefined },
        } as TProps & IIsolatedComponentProps;
        ReactDOM.render(createElement(this._parameters.frame, props), this.container);
    }

    public destroy(): void {
        //the controls write their state as they unmount
        ReactDOM.unmountComponentAtNode(this.container);
        //Power Apps hands it back to init when the control is shown again in this session
        this.context.mode.setControlState(this.state);
    }

    /** What the frame gets beside the props every frame gets. */
    protected getFrameProps(context: ComponentFramework.Context<TInputs>): Omit<TProps, keyof IPcfFrameProps> {
        return {} as Omit<TProps, keyof IPcfFrameProps>;
    }

    /** Whether the form's record is not saved yet. */
    protected isUnsavedRecord(context: ComponentFramework.Context<TInputs>): boolean {
        const contextInfo = (context.mode as ComponentFramework.Mode & { contextInfo?: { entityTypeName?: string; entityId?: string } }).contextInfo;
        return !!contextInfo?.entityTypeName && !contextInfo.entityId;
    }
}
