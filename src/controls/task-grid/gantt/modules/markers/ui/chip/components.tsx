import { ChipLabel } from "./label";

/** What a marker's chip is handed. */
export interface IChipRenderProps {
    className: string;
    text: string;
    /** What the chip says when pointed at, such as the date. */
    title: string;
    color: string;
    /** Cuts the text off with an ellipsis past this width. */
    maxWidth?: number;
    /** Goes on the element that holds the text, so the layer can measure its full width. */
    measureRef?: React.Ref<HTMLElement>;
}

/** The replaceable pieces of a marker's chip on the scale. */
export interface IChipComponents {
    /** Defaults to `TaskGantt.Markers.Ui.Chip.Label`. */
    onRender: (props: IChipRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IChipComponents}. */
export const ChipComponents: IChipComponents = {
    onRender: props => <ChipLabel {...props} />,
};
