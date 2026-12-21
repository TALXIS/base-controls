import { useTheme } from "@theme";
import { useEffect, useMemo, useRef } from "react";
import { ZoomSliderComponents, IZoomSliderComponents } from "./components";
import { getZoomSliderStyles } from "./styles";
import { useLatest } from "@core";
import { SliderInput } from "./slider";
import { ZoomButton } from "./zoom-button";

const HOLD_DELAY = 300;
const HOLD_INTERVAL = 75;

export interface IZoomSliderProps {
    value: number;
    onChange: (value: number) => void;
    /** Defaults to `0`. */
    min?: number;
    /** Defaults to `100`. */
    max?: number;
    /** What the slider snaps to and the buttons move by without `buttonStep` (default `1`). */
    step?: number;
    /** What the buttons move by (default `step`). */
    buttonStep?: number;
    disabled?: boolean;
    /** Accessible name of the slider itself. */
    ariaLabel?: string;
    /** Accessible name and tooltip of the button that moves down. */
    zoomOutLabel?: string;
    /** Accessible name and tooltip of the button that moves up. */
    zoomInLabel?: string;
    components?: Partial<IZoomSliderComponents>;
}

const ZoomSliderRoot = (props: IZoomSliderProps) => {
    const { onChange, disabled, min = 0, max = 100, step = 1 } = props;
    const valueRef = useLatest(props.value);
    const theme = useTheme();
    const components = { ...ZoomSliderComponents, ...props.components };
    const styles = useMemo(() => getZoomSliderStyles(theme, disabled), [disabled, theme]);
    const holdTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const holdIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const hasHeldRef = useRef(false);

    const changeZoomLevel = (direction: number) => {
        onChange(Math.max(min, Math.min(max, valueRef.current + direction * (props.buttonStep ?? step))));
    };

    const stopHold = () => {
        if (holdTimeoutRef.current) {
            clearTimeout(holdTimeoutRef.current);
            holdTimeoutRef.current = null;
        }
        if (holdIntervalRef.current) {
            clearInterval(holdIntervalRef.current);
            holdIntervalRef.current = null;
        }
    };

    const startHold = (direction: number) => {
        stopHold();
        hasHeldRef.current = false;
        holdTimeoutRef.current = setTimeout(() => {
            holdIntervalRef.current = setInterval(() => {
                hasHeldRef.current = true;
                changeZoomLevel(direction);
            }, HOLD_INTERVAL);
        }, HOLD_DELAY);
    };

    const onButtonClick = (direction: number) => {
        if (!hasHeldRef.current) {
            changeZoomLevel(direction);
        }
        hasHeldRef.current = false;
    };

    useEffect(() => {
        return () => {
            stopHold();
        };
    }, []);

    return components.onRender({
        className: styles.root,
        children: <>
            {components.onRenderZoomButton({
                className: styles.zoomButton,
                direction: 'out',
                title: props.zoomOutLabel,
                disabled,
                onStep: () => onButtonClick(-1),
                onHoldStart: () => startHold(-1),
                onHoldEnd: stopHold,
            })}
            {components.onRenderSlider({
                className: styles.slider,
                value: valueRef.current,
                min,
                max,
                step,
                disabled,
                ariaLabel: props.ariaLabel,
                onChange,
            })}
            {components.onRenderZoomButton({
                className: styles.zoomButton,
                direction: 'in',
                title: props.zoomInLabel,
                disabled,
                onStep: () => onButtonClick(1),
                onHoldStart: () => startHold(1),
                onHoldEnd: stopHold,
            })}
        </>,
    });
};

export const ZoomSlider = Object.assign(ZoomSliderRoot, {
    /** A Fluent slider without its value. */
    Slider: SliderInput,
    /** A plus or minus icon button that zooms a step, or repeatedly while held. */
    ZoomButton,
});
