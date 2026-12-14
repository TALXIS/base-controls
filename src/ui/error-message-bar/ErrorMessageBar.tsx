import { useMemo } from "react";
import { IUiCommand } from "../slots";
import { ThemeContext, useThemeBuilder, useTheme } from "@theme";
import { useLabels } from "@labels";
import { ErrorMessageBarComponents, IErrorMessageBarComponents } from "./components";
import { ERROR_MESSAGE_BAR_LABELS } from "./labels";
import { getErrorMessageBarStyles } from "./styles";

export interface IErrorMessageBarProps {
    /** The error, cut to one line on the bar and shown whole in a tooltip. */
    title: string;
    /** Shown by the *Details* command. */
    details?: string;
    /** Adds a *Details* command when there are details, such as `ErrorBoundary`'s `onOpenDetails`. */
    onOpenDetails?: (error: { title: string; details: string }) => void;
    /** Adds a *Try again* command that calls this. */
    onRetry?: () => void;
    /** Replacements for the bar, its title and its commands. */
    components?: Partial<IErrorMessageBarComponents>;
}

/** An error on one line with optional details and retry commands. */
export const ErrorMessageBarRoot = (props: IErrorMessageBarProps) => {
    const components = { ...ErrorMessageBarComponents, ...props.components };
    const labels = useLabels(ERROR_MESSAGE_BAR_LABELS);
    const theme = useTheme();
    const styles = useMemo(() => getErrorMessageBarStyles(), []);
    const commandBarTheme = useThemeBuilder({ colors: { primary: theme.palette.themePrimary, background: theme.semanticColors.errorBackground, text: theme.semanticColors.messageText } });

    const getCommands = (): IUiCommand[] => {
        const commands: IUiCommand[] = [];
        const { details, onOpenDetails } = props;
        if (details && onOpenDetails) {
            commands.push({ key: 'details', text: labels.get('errorMessageBar.details'), iconName: 'Info', onExecute: () => onOpenDetails({ title: props.title, details }) });
        }
        if (props.onRetry) {
            commands.push({ key: 'tryAgain', text: labels.get('errorMessageBar.tryAgain'), iconName: 'Refresh', onExecute: props.onRetry });
        }
        return commands;
    };

    return components.onRender({
        className: styles.errorMessageBar,
        actions: <ThemeContext theme={commandBarTheme}>{components.onRenderCommands({ className: styles.commands, commands: getCommands() })}</ThemeContext>,
        children: components.onRenderTitle({ className: styles.title, text: props.title }),
    });
};
