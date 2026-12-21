import { useEffect, useRef } from "react";
import { isDate } from "@talxis/client-libraries";
import { IControl, IOutputs, IParameters } from "../interfaces";
import { IControlSizing, useControlSizing } from "./useControlSizing";
import deepEqual from 'fast-deep-equal/es6';
import dayjs from "dayjs";

export interface IControlController<TOutputs> {
    sizing: IControlSizing,
    className: string;
    onNotifyOutputChanged: (outputs: TOutputs) => void,
}
/**
 * Provides automatic checking if the given outputs are different from the provided inputs. Use the provided method any time you want
 * to notify the framework that you wish to write changes. The hook will notify the framework only if the provided output differs from the current inputs.
 */
export const useControl = <TParameters extends IParameters, TOutputs extends IOutputs>(name: string, props: IControl<TParameters, TOutputs, any>): IControlController<TOutputs> => {
    const parametersRef = useRef<TParameters>(props.parameters);
    const sizing = useControlSizing(props.context.mode, props.parameters);

    useEffect(() => {
        parametersRef.current = props.parameters;
    }, [props.parameters]);

    const onNotifyOutputChanged = (outputs: TOutputs) => {
        let isDirty = false;
        for (let [key, outputValue] of Object.entries(outputs)) {
            let parameterValue = parametersRef.current[key]?.raw;
            if(isDate(parameterValue)) {
                parameterValue = dayjs(parameterValue).startOf('minute').toDate();
            }
            if (!deepEqual(parameterValue, outputValue)) {
                if (outputValue === null) {
                    outputValue = undefined;
                    //@ts-ignore
                    outputs[key] = undefined;
                }
                if (outputValue === "") {
                    outputValue = undefined
                    //@ts-ignore
                    outputs[key] = undefined;
                }
                if (parameterValue === null) {
                    parameterValue = undefined;
                }
                if (parameterValue === outputValue) {
                    continue
                }
                isDirty = true;
                break;
            }
        }
        if (!isDirty) {
            return;
        }
        //console.log(`Change detected, triggering notifyOutputChanged on control ${name}.`);
        props.onNotifyOutputChanged?.(outputs);
    };
    
    return {
        className: `talxis__baseControl__${name}`,
        sizing,
        onNotifyOutputChanged
    }
};
