import { useMemo } from "react";
import { ICalloutFooterComponents, CalloutFooterComponents } from "./components";
import { getCalloutFooterStyles } from "./styles";
import { DismissButton } from "./dismiss-button";

export interface ICalloutFooterProps {
    dismissText: string;
    /** Clears the failure. */
    onClear: () => void;
    components?: Partial<ICalloutFooterComponents>;
}

const CalloutFooterRoot = (props: ICalloutFooterProps) => {
    const styles = useMemo(() => getCalloutFooterStyles(), []);
    const components = { ...CalloutFooterComponents, ...props.components };
    return components.onRender({
        className: styles.footer,
        children: components.onRenderDismissButton({ text: props.dismissText, onClear: props.onClear }),
    });
};

/** The error callout's dismiss button. */
export const CalloutFooter = Object.assign(CalloutFooterRoot, {
    DismissButton,
});
