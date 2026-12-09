import { Icon } from "@fluentui/react";
import { TooltipHost } from "@ui";

/** What the lock is handed. */
export interface ICellUiLockIconRenderProps {
    className: string;
    /** Why the value cannot be changed. */
    message?: string;
}

/** The replaceable pieces of what says a cell's value cannot be changed. */
export interface ICellUiLockIconComponents {
    /** The icon carrying the message. */
    onRender: (props: ICellUiLockIconRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellUiLockIconComponents}. */
export const CellUiLockIconComponents: ICellUiLockIconComponents = {
    onRender: props => <TooltipHost content={props.message} hostClassName={props.className}>
        <Icon iconName='Lock' aria-label={props.message} />
    </TooltipHost>,
};
