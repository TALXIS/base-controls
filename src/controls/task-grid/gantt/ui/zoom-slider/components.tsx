import { IconButton, Slider } from "@fluentui/react";

/** What the slider is handed. */
export interface IGanttUiZoomSliderSliderRenderProps {
    className: string;
    value: number;
    min: number;
    max: number;
    step: number;
    disabled?: boolean;
    ariaLabel?: string;
    onChange: (value: number) => void;
}

/** What a zoom button is handed. */
export interface IGanttUiZoomSliderButtonRenderProps {
    className: string;
    /** Which way it zooms. */
    direction: 'out' | 'in';
    /** Its accessible name and tooltip. */
    title?: string;
    disabled?: boolean;
    /** Zooms by one step, unless a hold has already zoomed. */
    onStep: () => void;
    /** Starts zooming repeatedly while held. */
    onHoldStart: () => void;
    onHoldEnd: () => void;
}

/** The replaceable pieces of the zoom slider. */
export interface IGanttUiZoomSliderComponents {
    /** Holds the buttons and the slider between them. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderSlider: (props: IGanttUiZoomSliderSliderRenderProps) => JSX.Element | null;
    /** The buttons that zoom out and in by a step. */
    onRenderZoomButton: (props: IGanttUiZoomSliderButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGanttUiZoomSliderComponents}. */
export const GanttUiZoomSliderComponents: IGanttUiZoomSliderComponents = {
    onRender: props => <div {...props} />,
    onRenderSlider: props => <Slider
        className={props.className}
        value={props.value}
        min={props.min}
        max={props.max}
        step={props.step}
        disabled={props.disabled}
        ariaLabel={props.ariaLabel}
        showValue={false}
        onChange={value => props.onChange(value)} />,
    onRenderZoomButton: props => <IconButton
        className={props.className}
        iconProps={{ iconName: props.direction === 'in' ? 'Add' : 'Remove' }}
        ariaLabel={props.title}
        title={props.title}
        disabled={props.disabled}
        onClick={() => props.onStep()}
        onMouseDown={() => props.onHoldStart()}
        onMouseUp={() => props.onHoldEnd()}
        onMouseLeave={() => props.onHoldEnd()} />,
};
