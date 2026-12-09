import { Icon } from "@fluentui/react";
import { TooltipHost } from "@ui";

/** What the icon of an invalid cell is handed. */
export interface ICellUiFieldErrorIconRenderProps {
    className: string;
    /** What is wrong with the value. */
    message: string;
}

/** The replaceable pieces of what a cell says about an invalid value. */
export interface ICellUiFieldErrorComponents {
    /** What marks the cell's edges. */
    onRenderOutline: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The icon carrying the message. */
    onRenderIcon: (props: ICellUiFieldErrorIconRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellUiFieldErrorComponents}. */
export const CellUiFieldErrorComponents: ICellUiFieldErrorComponents = {
    onRenderOutline: props => <div {...props} />,
    onRenderIcon: props => <TooltipHost content={props.message} hostClassName={props.className}>
        <Icon iconName='StatusErrorFull' aria-label={props.message} />
    </TooltipHost>,
};
