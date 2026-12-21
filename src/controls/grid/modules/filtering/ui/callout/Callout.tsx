import { useMemo } from "react";
import { CalloutComponents, ICalloutComponents } from "./components";
import { getCalloutStyles } from "./styles";
import { CalloutHeader } from "./header";
import { CalloutPopup } from "./popup";

export interface ICalloutProps {
    /** What the callout points at. */
    anchor?: HTMLElement;
    title: string;
    onDismiss: () => void;
    /** What the filter is set with, drawn under the header. */
    children?: React.ReactNode;
    components?: Partial<ICalloutComponents>;
}

const CalloutRoot = (props: ICalloutProps) => {
    const components = { ...CalloutComponents, ...props.components };
    const styles = useMemo(() => getCalloutStyles(), []);

    if (!props.anchor) {
        return null;
    }
    return components.onRender({
        anchor: props.anchor,
        onDismiss: props.onDismiss,
        className: styles.root,
        children: <>
            <CalloutHeader title={props.title} onClose={props.onDismiss} components={components.header} />
            {props.children}
        </>,
    });
};

/** The callout a column's filter is set in. */
export const Callout = Object.assign(CalloutRoot, {
    /** The callout pointed at the column's header. */
    Popup: CalloutPopup,
    /** The title and the close button. */
    Header: CalloutHeader,
});
