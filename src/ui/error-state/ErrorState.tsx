import { useMemo } from "react";
import { useTheme } from "@theme";
import { useLabels } from "@labels";
import { ErrorStateComponents, IErrorStateComponents } from "./components";
import { ErrorStateIllustration } from "./illustration";
import { ERROR_STATE_LABELS } from "./labels";
import { getErrorStateStyles } from "./styles";

export interface IErrorStateProps {
    /** What went wrong, shown below the heading. */
    message: string;
    /** Shown by the *Details* button. */
    details?: string;
    /** Adds a *Details* button when there are details, such as `useOpenErrorDialog()`. */
    onOpenDetails?: (error: { title: string; details: string }) => void;
    /** Adds a *Try again* button that calls this. */
    onRetry?: () => void;
    components?: Partial<IErrorStateComponents>;
}

/** An illustration above the error's message and its buttons, sized to the box it fills. */
export const ErrorStateRoot = (props: IErrorStateProps) => {
    const components = { ...ErrorStateComponents, ...props.components };
    const labels = useLabels(ERROR_STATE_LABELS);
    const theme = useTheme();
    const styles = useMemo(() => getErrorStateStyles(theme), [theme]);
    const { message, details, onOpenDetails, onRetry } = props;
    const canOpenDetails = !!details && !!onOpenDetails;

    const renderButtons = () => components.onRenderButtons({
        className: styles.buttons,
        children: <>
            {onRetry && components.onRenderRetryButton({ text: labels.get('errorState.tryAgain'), iconProps: { iconName: 'Refresh' }, onClick: onRetry })}
            {canOpenDetails && components.onRenderDetailsButton({ text: labels.get('errorState.details'), onClick: () => onOpenDetails!({ title: message, details: details! }) })}
        </>,
    });

    return components.onRender({
        role: 'alert',
        className: styles.errorState,
        children: components.onRenderBody({
            className: styles.body,
            children: <>
                <ErrorStateIllustration components={components.illustration} />
                {components.onRenderHeading({ as: 'h2', className: styles.heading, children: labels.get('errorState.heading') })}
                {components.onRenderMessage({ as: 'p', className: styles.message, title: message, children: message })}
                {(onRetry || canOpenDetails) && renderButtons()}
            </>,
        }),
    });
};
