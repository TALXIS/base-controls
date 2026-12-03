import { TooltipHost } from "@ui";

/** What a marker's chip is handed. */
export interface IMarkerUiChipRenderProps {
    className: string;
    text: string;
    /** What the chip says when pointed at, such as the date. */
    title: string;
    color: string;
    /** Cuts the text off with an ellipsis past this width. */
    maxWidth?: number;
}

/** The replaceable pieces of a marker's chip on the scale. */
export interface IMarkerUiChipComponents {
    onRender: (props: IMarkerUiChipRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IMarkerUiChipComponents}. */
export const MarkerUiChipComponents: IMarkerUiChipComponents = {
    onRender: props => <TooltipHost hostClassName={props.className} content={props.title}>
        <span style={{ maxWidth: props.maxWidth }}>{props.text}</span>
    </TooltipHost>,
};
