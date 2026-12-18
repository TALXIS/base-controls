import React from 'react';
import ReactDOM from 'react-dom';
import type { IIsolatedFrameProps } from '@controls/isolated-frame';
import type { PcfFrameHost } from './PcfFrame';
import { IPcfAppProps, PcfApp } from './PcfApp';
import { getPcfReactEntryStyles } from './styles';
import { IPcfUnavailableProps, PcfUnavailable } from './unavailable';
import { getPcfHeight } from './PcfPage';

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

interface IPcfReactEntryRenderParameters<TInputs, TOutputs> {
    /** Draws the PCF in place under `PcfApp`. */
    onRender: (props: IPcfReactEntryProps<TInputs, TOutputs>) => JSX.Element | null;
}

/** What `onRenderFrame` hands the frame beside the props every content gets. */
export interface IPcfReactEntryFrameRenderProps<TInputs = unknown, TOutputs = Record<string, never>> extends IPcfReactEntryProps<TInputs, TOutputs> {
    components: IPcfAppProps['components'];
    frame: IIsolatedFrameProps;
}

interface IPcfReactEntryFrameParameters<TInputs, TOutputs> {
    /** Draws the component `createPcfFrame` made. */
    onRenderFrame: (props: IPcfReactEntryFrameRenderProps<TInputs, TOutputs>) => JSX.Element;
}

/** The iframe a PCF draws in; laid over the height the `Height` input sets. */
export interface IPcfReactEntryFrameProps<TProps extends IPcfReactEntryProps<any, any>> extends IIsolatedFrameProps {
    /** Made by `createPcfFrame` at module level. */
    component: PcfFrameHost<TProps>;
}

/** Replacements for what the entry draws itself. */
export interface IPcfReactEntryComponents {
    /** The error the PCF's content throws. */
    error?: NonNullable<IPcfAppProps['components']>['error'];
    /** The message shown while the PCF is unavailable. */
    unavailable?: IPcfUnavailableProps['components'];
}

/** Stands in for the host where there is none, such as in the PCF test harness. */
export interface IPcfReactEntryMock<TInputs = unknown> {
    /** Runs before the entry's own `init`. */
    onInit?: (context: ComponentFramework.Context<TInputs>, container: HTMLDivElement) => void;
    /** Runs before the entry reads the context on every `updateView`. */
    onUpdateView?: (context: ComponentFramework.Context<TInputs>) => void;
}

export type IPcfReactEntryParameters<TInputs, TOutputs = Record<string, never>> = (IPcfReactEntryRenderParameters<TInputs, TOutputs> | IPcfReactEntryFrameParameters<TInputs, TOutputs>) & {
    /** Whether `PcfUnavailable` is shown instead of the content. */
    isUnavailable?: (context: ComponentFramework.Context<TInputs>) => boolean;
    /** The content's height; defaults to `getPcfHeight`, and `undefined` follows the content. */
    getHeight?: (context: ComponentFramework.Context<TInputs>) => string | undefined;
    components?: IPcfReactEntryComponents;
    mock?: IPcfReactEntryMock<TInputs>;
};

/** The base class of every PCF: renders its React content and keeps its state. */
export class PcfReactEntry<TInputs, TOutputs = Record<string, never>> implements ComponentFramework.StandardControl<TInputs, TOutputs> {
    private _context!: ComponentFramework.Context<TInputs>;
    private _container!: HTMLDivElement;
    private _state: ComponentFramework.Dictionary = {};
    private _parameters: IPcfReactEntryParameters<TInputs, TOutputs>;
    private _notifyOutputChanged!: () => void;
    private _outputs = {} as TOutputs;

    constructor(parameters: IPcfReactEntryParameters<TInputs, TOutputs>) {
        this._parameters = parameters;
    }

    public init(context: ComponentFramework.Context<TInputs>, notifyOutputChanged: () => void, state: ComponentFramework.Dictionary, container: HTMLDivElement): void {
        this._parameters.mock?.onInit?.(context, container);
        this._context = context;
        this._container = container;
        this._state = state ?? {};
        this._notifyOutputChanged = notifyOutputChanged;
    }

    public updateView(context: ComponentFramework.Context<TInputs>): void {
        this._parameters.mock?.onUpdateView?.(context);
        this._context = context;
        const height = this._parameters.getHeight ? this._parameters.getHeight(context) : getPcfHeight(context);
        this._container.classList.add(getPcfReactEntryStyles(height).container);
        ReactDOM.render(this._render(context, height), this._container);
    }

    public getOutputs(): TOutputs {
        return this._outputs;
    }

    public destroy(): void {
        //the controls write their state as they unmount
        ReactDOM.unmountComponentAtNode(this._container);
        //Power Apps hands it back to init when the control is shown again in this session
        this._context.mode.setControlState(this._state);
    }

    private _render(context: ComponentFramework.Context<TInputs>, height: string | undefined): React.ReactElement {
        const parameters = this._parameters;
        //a fresh tree once the PCF becomes available, such as when a new record is saved
        if (parameters.isUnavailable?.(context)) {
            return <PcfApp key="unavailable" context={context} state={this._state}><PcfUnavailable components={parameters.components?.unavailable} /></PcfApp>;
        }
        const props: IPcfReactEntryProps<TInputs, TOutputs> = { context, height, state: this._state, onNotifyOutputChanged: this._onNotifyOutputChanged };
        const components = { error: parameters.components?.error };
        if ('onRenderFrame' in parameters) {
            return <React.Fragment key="available">{parameters.onRenderFrame({ ...props, components, frame: { height } })}</React.Fragment>;
        }
        return <PcfApp key="available" context={context} state={this._state} components={components}>{parameters.onRender(props)}</PcfApp>;
    }

    private _onNotifyOutputChanged = (outputs: TOutputs) => {
        this._outputs = outputs;
        this._notifyOutputChanged();
    };
}
