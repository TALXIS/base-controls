import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";
import type { IRecordSaveUiErrorCalloutHeaderComponents } from "./header";
import type { IRecordSaveUiErrorCalloutErrorComponents } from "./error";
import type { IRecordSaveUiErrorCalloutFooterComponents } from "./footer";

/** The replaceable pieces of what a row says when its record refused to save. */
export interface IRecordSaveUiErrorCalloutComponents {
    /** What everything is drawn in, pointed at the indicator. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** What the list of errors is drawn in. */
    onRenderErrors: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    header?: Partial<IRecordSaveUiErrorCalloutHeaderComponents>;
    /** Each reason the record refused to save. */
    error?: Partial<IRecordSaveUiErrorCalloutErrorComponents>;
    footer?: Partial<IRecordSaveUiErrorCalloutFooterComponents>;
}

/** The defaults for {@link IRecordSaveUiErrorCalloutComponents}. */
export const RecordSaveUiErrorCalloutComponents: IRecordSaveUiErrorCalloutComponents = {
    onRender: props => <Callout target={toCalloutTarget(props.anchor)} className={props.className} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>,
    onRenderErrors: props => <div {...props} />,
};
