import { IconButton } from "@fluentui/react";

/** What a group's chevron is handed. */
export interface IGroupingUiToggleButtonRenderProps {
    className: string;
    isExpanded: boolean;
    /** The accessible name and tooltip. */
    text?: string;
    onToggle: () => void;
}

/** The replaceable pieces of what opens and closes one group. */
export interface IGroupingUiToggleComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderButton: (props: IGroupingUiToggleButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGroupingUiToggleComponents}. */
export const GroupingUiToggleComponents: IGroupingUiToggleComponents = {
    onRender: props => <div {...props} />,
    onRenderButton: props => <IconButton
        className={props.className}
        iconProps={{ iconName: props.isExpanded ? 'ChevronDown' : 'ChevronRight' }}
        ariaLabel={props.text}
        title={props.text}
        aria-expanded={props.isExpanded}
        onClick={() => props.onToggle()} />,
};
