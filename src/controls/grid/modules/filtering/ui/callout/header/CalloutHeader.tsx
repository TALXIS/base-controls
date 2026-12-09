import { useMemo } from "react";
import { FilteringUiCalloutHeaderComponents, IFilteringUiCalloutHeaderComponents } from "./components";
import { getFilteringUiCalloutHeaderStyles } from "./styles";

export interface IFilteringUiCalloutHeaderProps {
    title: string;
    onClose: () => void;
    components?: Partial<IFilteringUiCalloutHeaderComponents>;
}

/** The filter callout's title and close button. */
export const FilteringUiCalloutHeader = (props: IFilteringUiCalloutHeaderProps) => {
    const styles = useMemo(() => getFilteringUiCalloutHeaderStyles(), []);
    const components = { ...FilteringUiCalloutHeaderComponents, ...props.components };
    return components.onRender({
        className: styles.header,
        children: <>
            {components.onRenderTitle({ className: styles.title, text: props.title })}
            {components.onRenderCloseButton({ className: styles.closeButton, onClose: props.onClose })}
        </>,
    });
};
