import { useMemo } from "react";
import { FilteringUiCalloutComponents, IFilteringUiCalloutComponents } from "./components";
import { getFilteringUiCalloutStyles } from "./styles";
import { FilteringUiCalloutHeader } from "./header";

export interface IFilteringUiCalloutProps {
    /** What the callout points at. */
    anchor?: HTMLElement;
    title: string;
    onDismiss: () => void;
    /** What the filter is set with, drawn under the header. */
    children?: React.ReactNode;
    components?: Partial<IFilteringUiCalloutComponents>;
}

/** The callout a column's filter is set in. */
export const FilteringUiCallout = (props: IFilteringUiCalloutProps) => {
    const components = { ...FilteringUiCalloutComponents, ...props.components };
    const styles = useMemo(() => getFilteringUiCalloutStyles(), []);

    if (!props.anchor) {
        return null;
    }
    return components.onRender({
        anchor: props.anchor,
        onDismiss: props.onDismiss,
        className: styles.root,
        children: <>
            <FilteringUiCalloutHeader title={props.title} onClose={props.onDismiss} components={components.header} />
            {props.children}
        </>,
    });
};
