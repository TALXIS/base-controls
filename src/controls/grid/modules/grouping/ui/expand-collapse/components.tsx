import { CollapseButton } from "./button";

/** What an expand or collapse button is handed. */
export interface ICollapseButtonRenderProps {
    className: string;
    /** Whether the button opens or closes a level of groups. */
    action: 'expand' | 'collapse';
    title: string;
    disabled: boolean;
    onClick: () => void;
}

/** The replaceable pieces of what opens and closes the groups a level at a time. */
export interface IExpandCollapseComponents {
    /** What both buttons are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.Grouping.Ui.ExpandCollapse.Button`. */
    onRenderButton: (props: ICollapseButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IExpandCollapseComponents}. */
export const ExpandCollapseComponents: IExpandCollapseComponents = {
    onRender: props => <div {...props} />,
    onRenderButton: props => <CollapseButton {...props} />,
};
