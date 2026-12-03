import { IconButton } from "@fluentui/react";

/** What an expand or collapse button is handed. */
export interface IGroupingUiExpandCollapseButtonRenderProps {
    className: string;
    /** Whether the button opens or closes a level of groups. */
    action: 'expand' | 'collapse';
    title: string;
    disabled: boolean;
    onClick: () => void;
}

/** The replaceable pieces of what opens and closes the groups a level at a time. */
export interface IGroupingUiExpandCollapseComponents {
    /** What both buttons are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderButton: (props: IGroupingUiExpandCollapseButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IGroupingUiExpandCollapseComponents}. */
export const GroupingUiExpandCollapseComponents: IGroupingUiExpandCollapseComponents = {
    onRender: props => <div {...props} />,
    onRenderButton: props => <IconButton
        className={props.className}
        title={props.title}
        ariaLabel={props.title}
        disabled={props.disabled}
        iconProps={{ iconName: props.action === 'expand' ? 'Add' : 'Remove' }}
        onClick={() => props.onClick()} />,
};
