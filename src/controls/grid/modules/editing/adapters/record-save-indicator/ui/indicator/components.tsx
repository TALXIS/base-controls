import { css, IconButton, SpinnerSize } from "@fluentui/react";
import { Spinner } from "@ui";
import type { IRecordSaveUiIndicatorState } from "./RecordSaveUiIndicator";

/** What the indicator's root slot is handed. */
export interface IRecordSaveUiIndicatorRenderProps {
    className: string;
    /** The element the error callout points at. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** What the status slot is handed. */
export interface IRecordSaveUiIndicatorStatusRenderProps {
    className: string;
    state: IRecordSaveUiIndicatorState;
    /** Opens or closes the errors of a failed save. */
    onToggleErrors: () => void;
}

/** The replaceable pieces of what a row says about its last save. */
export interface IRecordSaveUiIndicatorComponents {
    onRender: (props: IRecordSaveUiIndicatorRenderProps) => JSX.Element | null;
    /** What says the record is saving, or how its save went. */
    onRenderStatus: (props: IRecordSaveUiIndicatorStatusRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IRecordSaveUiIndicatorComponents}. */
export const RecordSaveUiIndicatorComponents: IRecordSaveUiIndicatorComponents = {
    onRender: props => <div ref={props.rootRef} className={css(props.className)}>{props.children}</div>,
    onRenderStatus: props => props.state === 'saving'
        ? <Spinner className={css(props.className)} size={SpinnerSize.small} />
        : <IconButton className={css(props.className)} iconProps={{ iconName: props.state === 'succeeded' ? 'SkypeCircleCheck' : 'StatusErrorFull' }} onClick={() => props.onToggleErrors()} />,
};
