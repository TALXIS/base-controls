import { Callout, IUiCalloutRenderProps, toCalloutTarget } from "@ui";
import type { IFilteringUiCalloutHeaderComponents } from "./header";

/** The replaceable pieces of the callout a column's filter is set in. */
export interface IFilteringUiCalloutComponents {
    /** What everything is drawn in, pointed at the column's header. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** The title and the close button. */
    header?: Partial<IFilteringUiCalloutHeaderComponents>;
}

/** The defaults for {@link IFilteringUiCalloutComponents}. */
export const FilteringUiCalloutComponents: IFilteringUiCalloutComponents = {
    onRender: props => <Callout target={toCalloutTarget(props.anchor)} calloutWidth={230} className={props.className} onDismiss={() => props.onDismiss?.()}>{props.children}</Callout>,
};
