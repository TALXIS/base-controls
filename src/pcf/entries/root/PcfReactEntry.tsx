import React from 'react';
import ReactDOM from 'react-dom';
import { getClassNames } from '@core';
import type { IIsolatedFrameProps } from '@controls/isolated-frame';
import type { PcfFrameHost } from './PcfFrame';
import { IPcfAppProps, PcfApp } from './PcfApp';
import { getPcfReactEntryStyles } from './styles';
import { IPcfUnavailableProps, PcfUnavailable } from './unavailable';

/** The inputs every `PcfReactEntry` reads. */
export interface IPcfReactEntryInputs {
    /** The content's height, or `100%` to fill the form section. */
    Height?: ComponentFramework.PropertyTypes.StringProperty;
}

/** What `PcfReactEntry` hands every content. */
export interface IPcfReactEntryProps<TInputs = unknown, TOutputs = Record<string, never>> {
    context: ComponentFramework.Context<TInputs>;
    /** The PCF's `Height` input. */
    height?: string;
    /** Where the controls keep their state, such as the open view, for the next mount. */
    state?: ComponentFramework.Dictionary;
    /** Hands the PCF's outputs to the host. */
    onNotifyOutputChanged: (outputs: TOutputs) => void;
}

interface IPcfReactEntryRenderParameters<TProps> {
    /** Draws the PCF in place under `PcfApp`. */
    onRender: (props: TProps) => JSX.Element | null;
}

/** The iframe a PCF draws in; laid over the height the `Height` input sets. */
export interface IPcfReactEntryFrameProps<TProps extends IPcfReactEntryProps<any, any>> extends IIsolatedFrameProps {
    /** Made by `createPcfFrame` at module level. */
    component: PcfFrameHost<TProps>;
}

interface IPcfReactEntryFrameParameters<TProps extends IPcfReactEntryProps<any, any>> {
    frame: IPcfReactEntryFrameProps<TProps>;
}

/** Replacements for what the entry draws itself. */
export interface IPcfReactEntryComponents {
    /** The error the PCF's content throws. */
    error?: NonNullable<IPcfAppProps['components']>['error'];
    /** The message shown while the PCF is unavailable. */
    unavailable?: IPcfUnavailableProps['components'];
}

/** Stands in for the host where there is none, such as `createPcfHarnessMock` in the PCF test harness. */
export interface IPcfReactEntryMock<TInputs = unknown> {
    /** Runs before the entry's own `init`. */
    onInit?: (context: ComponentFramework.Context<TInputs>, container: HTMLDivElement) => void;
    /** Runs before the entry reads the context on every `updateView`. */
    onUpdateView?: (context: ComponentFramework.Context<TInputs>) => void;
}

export type IPcfReactEntryParameters<TInputs, TProps extends IPcfReactEntryProps<any, any>> = (IPcfReactEntryRenderParameters<TProps> | IPcfReactEntryFrameParameters<TProps>) & {
    /** Whether `PcfUnavailable` is shown instead of the content. */
    isUnavailable?: (context: ComponentFramework.Context<TInputs>) => boolean;
    components?: IPcfReactEntryComponents;
    mock?: IPcfReactEntryMock<TInputs>;
};

/** Renders a PCF's React content, in place or in a frame, and keeps its state for the session. */
export class PcfReactEntry<TInputs, TOutputs = Record<string, never>, TProps extends IPcfReactEntryProps<any, TOutputs> = IPcfReactEntryProps<TInputs, TOutputs>> implements ComponentFramework.StandardControl<TInputs, TOutputs> {
    protected context!: ComponentFramework.Context<TInputs>;
    protected container!: HTMLDivElement;
    protected state: ComponentFramework.Dictionary = {};
    private _parameters: IPcfReactEntryParameters<TInputs, TProps>;
    private _notifyOutputChanged!: () => void;
    private _outputs = {} as TOutputs;

    constructor(parameters: IPcfReactEntryParameters<TInputs, TProps>) {
        this._parameters = parameters;
    }

    public init(context: ComponentFramework.Context<TInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._parameters.mock?.onInit?.(context, container);
        this.context = context;
        this.container = container;
        this.state = state ?? {};
        this._notifyOutputChanged = notifyOutputChanged;
    }

    public updateView(context: ComponentFramework.Context<TInputs>): void {
        this._parameters.mock?.onUpdateView?.(context);
        this.context = context;
        const height = this.getHeight(context);
        const styles = getPcfReactEntryStyles(height);
        const fills = height === '100%';
        this.container.classList.toggle(styles.container, fills);
        ReactDOM.render(this._render(context, height, fills ? styles.fill : undefined, height && !fills ? styles.fixedHeight : undefined), this.container);
    }

    public getOutputs(): TOutputs {
        return this._outputs;
    }

    public destroy(): void {
        //the controls write their state as they unmount
        ReactDOM.unmountComponentAtNode(this.container);
        //Power Apps hands it back to init when the control is shown again in this session
        this.context.mode.setControlState(this.state);
    }

    /** What the content gets beside the props every content gets. */
    protected getContentProps(context: ComponentFramework.Context<TInputs>): Omit<TProps, keyof IPcfReactEntryProps<TInputs, TOutputs>> {
        return {} as Omit<TProps, keyof IPcfReactEntryProps<TInputs, TOutputs>>;
    }

    /** The content's height, from the `Height` input; `undefined` follows the content. */
    protected getHeight(context: ComponentFramework.Context<TInputs>): string | undefined {
        return (context.parameters as IPcfReactEntryInputs).Height?.raw?.trim() || undefined;
    }

    private _render(context: ComponentFramework.Context<TInputs>, height: string | undefined, fillClassName: string | undefined, fixedHeightClassName: string | undefined): React.ReactElement {
        const parameters = this._parameters;
        //a fresh tree once the PCF becomes available, such as when a new record is saved
        if (parameters.isUnavailable?.(context)) {
            return <PcfApp key="unavailable" context={context} state={this.state}><PcfUnavailable components={parameters.components?.unavailable} /></PcfApp>;
        }
        const props = { ...this.getContentProps(context), context, height, state: this.state, onNotifyOutputChanged: this._onNotifyOutputChanged } as TProps;
        if ('frame' in parameters) {
            const { component: Frame, ...frameProps } = parameters.frame;
            return <Frame key="available" {...props} components={{ error: parameters.components?.error }} frame={{ height, ...frameProps, className: getClassNames([fillClassName, frameProps.className]) }} />;
        }
        return <PcfApp key="available" context={context} state={this.state} className={fillClassName ?? fixedHeightClassName} components={{ error: parameters.components?.error }}>{parameters.onRender(props)}</PcfApp>;
    }

    private _onNotifyOutputChanged = (outputs: TOutputs) => {
        this._outputs = outputs;
        this._notifyOutputChanged();
    };
}
