import { useMemo } from "react";
import { ErrorActionsComponents, IErrorActionsComponents } from "./components";
import { getErrorActionsStyles } from "./styles";
import { ErrorAction } from "./action";

export interface IErrorActionsProps {
    retryText: string;
    detailsText: string;
    /** Adds the retry button. */
    onRetry?: () => void;
    /** Adds the details button. */
    onOpenDetails?: () => void;
    components?: Partial<IErrorActionsComponents>;
}

const ErrorActionsRoot = (props: IErrorActionsProps) => {
    const components = { ...ErrorActionsComponents, ...props.components };
    const styles = useMemo(() => getErrorActionsStyles(), []);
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

/** The error state's buttons; nothing when there is nothing to do. */
export const ErrorActions = Object.assign(ErrorActionsRoot, {
    Action: ErrorAction,
});
