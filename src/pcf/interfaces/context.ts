import type { IFormatting } from "@talxis/client-libraries";
import { IParameters } from "./parameters";

export interface IOutputs {
    [key: string]: any
}

/** The PCF context as this library provides it, with its own formatting. */
export interface IPcfContext<TInputs = any, TEvents = any> extends ComponentFramework.Context<TInputs, TEvents> {
    formatting: IFormatting;
}

export interface IControl<TParameters extends IParameters, TOutputs, TComponentProps> {
    context: IPcfContext;
    parameters: TParameters;
    state?: ComponentFramework.Dictionary;
    /**
    * Fires when the component changes the parameter value. It is usually fired directly after the change occurs in the value.
    * Exceptions are input based component where it fires on the blur event.
    */
    onNotifyOutputChanged?: (outputs: TOutputs) => void;
    /** Changes the props of the inner component the control draws. */
    onOverrideComponentProps?: (props: TComponentProps) => TComponentProps; 
}