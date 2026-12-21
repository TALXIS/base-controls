import { IndicatorStatus } from "./status";
import { IndicatorBox } from "./box";
import type { ISaveIndicatorState } from "./SaveIndicator";

/** What the indicator's root slot is handed. */
export interface ISaveIndicatorRenderProps {
    className: string;
    /** The element the error callout points at. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** What the status slot is handed. */
export interface IIndicatorStatusRenderProps {
    className: string;
    state: ISaveIndicatorState;
    /** Opens or closes the errors of a failed save. */
    onToggleErrors: () => void;
}

/** The replaceable pieces of what a row says about its last save. */
export interface ISaveIndicatorComponents {
    /** Defaults to `Grid.Editing.Ui.RecordSave.Indicator.Box`. */
    onRender: (props: ISaveIndicatorRenderProps) => JSX.Element | null;
    /** The save's state; defaults to `Grid.Editing.Ui.RecordSave.Indicator.Status`. */
    onRenderStatus: (props: IIndicatorStatusRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ISaveIndicatorComponents}. */
export const SaveIndicatorComponents: ISaveIndicatorComponents = {
    onRender: props => <IndicatorBox {...props} />,
    onRenderStatus: props => <IndicatorStatus {...props} />,
};
