import { Slider } from "@fluentui/react";
import type { ISliderInputRenderProps } from "../components";

/** A Fluent slider without its value. */
export const SliderInput = (props: ISliderInputRenderProps) => <Slider
    className={props.className}
    value={props.value}
    min={props.min}
    max={props.max}
    step={props.step}
    disabled={props.disabled}
    ariaLabel={props.ariaLabel}
    showValue={false}
    onChange={value => props.onChange(value)} />;
