import type { MarkerLineStyle } from "./MarkerUiLine";

/** What a marker's line is handed. */
export interface IMarkerUiLineRenderProps {
    className: string;
    /** The colour its chip is filled with. */
    color: string;
    lineStyle: MarkerLineStyle;
}

/** The replaceable pieces of a marker's line. */
export interface IMarkerUiLineComponents {
    /** The line itself, down the whole timeline. */
    onRender: (props: IMarkerUiLineRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IMarkerUiLineComponents}. */
export const MarkerUiLineComponents: IMarkerUiLineComponents = {
    onRender: props => <div className={props.className} style={{ background: props.lineStyle === 'solid' ? props.color : `repeating-linear-gradient(to bottom, ${props.color} 0 6px, transparent 6px 11px)` }} />,
};
