import { SliderInput } from "./slider";
import { ZoomButton } from "./zoom-button";

/** What the slider is handed. */
export interface ISliderInputRenderProps {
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
export interface IZoomButtonRenderProps {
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
export interface IZoomSliderComponents {
    /** Holds the buttons and the slider between them. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `TaskGantt.Ui.ZoomSlider.Slider`. */
    onRenderSlider: (props: ISliderInputRenderProps) => JSX.Element | null;
    /** The buttons that zoom out and in by a step; defaults to `TaskGantt.Ui.ZoomSlider.ZoomButton`. */
    onRenderZoomButton: (props: IZoomButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IZoomSliderComponents}. */
export const ZoomSliderComponents: IZoomSliderComponents = {
    onRender: props => <div {...props} />,
    onRenderSlider: props => <SliderInput {...props} />,
    onRenderZoomButton: props => <ZoomButton {...props} />,
};
