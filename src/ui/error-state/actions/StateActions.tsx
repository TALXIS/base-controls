import { useMemo } from "react";
import { ErrorStateActionsComponents, IErrorStateActionsComponents } from "./components";
import { getErrorStateActionsStyles } from "./styles";

export interface IErrorStateActionsProps {
    retryText: string;
    detailsText: string;
    /** Adds the retry button. */
    onRetry?: () => void;
    /** Adds the details button. */
    onOpenDetails?: () => void;
    components?: Partial<IErrorStateActionsComponents>;
}

/** The error state's buttons; nothing when there is nothing to do. */
export const ErrorStateActions = (props: IErrorStateActionsProps) => {
    const components = { ...ErrorStateActionsComponents, ...props.components };
    const styles = useMemo(() => getErrorStateActionsStyles(), []);
    if (!props.onRetry && !props.onOpenDetails) {
        return null;
    }
    return components.onRender({
        className: styles.errorStateActions,
        children: <>
            {props.onRetry && components.onRenderAction({ action: 'retry', text: props.retryText, isPrimary: true, onExecute: props.onRetry })}
            {props.onOpenDetails && components.onRenderAction({ action: 'details', text: props.detailsText, isPrimary: false, onExecute: props.onOpenDetails })}
        </>,
    });
};
