import { Icon, Label } from "@fluentui/react";
import { TooltipHost } from "@ui";
import type { FormV2UiCellRequiredLevel } from "../components";

/** What the label's text is handed. */
export interface IFormV2UiCellLabelTextRenderProps {
    className: string;
    text: string;
}

/** What the required mark is handed. */
export interface IFormV2UiCellRequiredMarkRenderProps {
    className: string;
    requiredLevel: Exclude<FormV2UiCellRequiredLevel, 'none'>;
}

/** What the lock is handed. */
export interface IFormV2UiCellLockRenderProps {
    className: string;
}

/** The replaceable pieces of a cell's label. */
export interface IFormV2UiCellLabelComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderText: (props: IFormV2UiCellLabelTextRenderProps) => JSX.Element | null;
    onRenderRequiredMark: (props: IFormV2UiCellRequiredMarkRenderProps) => JSX.Element | null;
    /** Shown while the field cannot be changed. */
    onRenderLock: (props: IFormV2UiCellLockRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IFormV2UiCellLabelComponents}. */
export const FormV2UiCellLabelComponents: IFormV2UiCellLabelComponents = {
    onRender: props => <div {...props} />,
    onRenderText: props => <Label className={props.className}><TooltipHost content={props.text}>{props.text}</TooltipHost></Label>,
    onRenderRequiredMark: props => props.requiredLevel === 'required'
        ? <span className={props.className}>*</span>
        : <Icon className={props.className} iconName='Add' />,
    onRenderLock: props => <Icon className={props.className} iconName='Lock' />,
};
