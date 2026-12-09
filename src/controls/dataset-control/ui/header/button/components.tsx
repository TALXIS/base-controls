import { CommandBarButton } from "@fluentui/react";
import { TooltipHost } from "@ui";

/** What a header button is handed. */
export interface IDatasetControlUiHeaderButtonRenderProps {
    className: string;
    text: string;
    iconName: string;
    /** Whether only the icon is drawn, with the text as a tooltip. */
    isCompact: boolean;
    disabled?: boolean;
    onClick: () => void;
}

/** The replaceable pieces of a header button. */
export interface IDatasetControlUiHeaderButtonComponents {
    onRender: (props: IDatasetControlUiHeaderButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDatasetControlUiHeaderButtonComponents}. */
export const DatasetControlUiHeaderButtonComponents: IDatasetControlUiHeaderButtonComponents = {
    //always wrapped, so the button is not remounted when it turns compact
    onRender: props => <TooltipHost content={props.isCompact ? props.text : undefined} setAriaDescribedBy={false} hostClassName={props.className}>
        <CommandBarButton
            text={props.isCompact ? undefined : props.text}
            ariaLabel={props.text}
            iconProps={{ iconName: props.iconName }}
            disabled={props.disabled}
            onClick={() => props.onClick()} />
    </TooltipHost>,
};
