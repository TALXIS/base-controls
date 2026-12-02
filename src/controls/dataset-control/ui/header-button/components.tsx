import { CommandBarButton, IButtonProps, ITooltipHostProps } from "@fluentui/react";
import { TooltipHost } from "@ui";

/** The replaceable pieces of a header button. */
export interface IDatasetControlUiHeaderButtonComponents {
    /** The tooltip around the button, which shows its text while the button is compact. */
    onRender: (props: ITooltipHostProps) => JSX.Element | null;
    /** The button. */
    onRenderButton: (props: IButtonProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiHeaderButtonComponents}. */
export const DatasetControlUiHeaderButtonComponents: IDatasetControlUiHeaderButtonComponents = {
    onRender: props => <TooltipHost {...props} />,
    onRenderButton: props => <CommandBarButton {...props} />,
};
