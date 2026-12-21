import { useMemo } from "react";
import { CalloutHeaderComponents, ICalloutHeaderComponents } from "./components";
import { getCalloutHeaderStyles } from "./styles";
import { HeaderTitle } from "./title";
import { CloseButton } from "./close-button";

export interface ICalloutHeaderProps {
    title: string;
    onClose: () => void;
    components?: Partial<ICalloutHeaderComponents>;
}

const CalloutHeaderRoot = (props: ICalloutHeaderProps) => {
    const styles = useMemo(() => getCalloutHeaderStyles(), []);
    const components = { ...CalloutHeaderComponents, ...props.components };
    return components.onRender({
        className: styles.header,
        children: <>
            {components.onRenderTitle({ className: styles.title, text: props.title })}
            {components.onRenderCloseButton({ className: styles.closeButton, onClose: props.onClose })}
        </>,
    });
};

/** The filter callout's title and close button. */
export const CalloutHeader = Object.assign(CalloutHeaderRoot, {
    /** The title. */
    Title: HeaderTitle,
    /** The close button. */
    CloseButton,
});
