import { ToggleButton } from "./button";

/** What a group's chevron is handed. */
export interface IToggleButtonRenderProps {
    className: string;
    isExpanded: boolean;
    /** The accessible name and tooltip. */
    text?: string;
    onToggle: () => void;
}

/** The replaceable pieces of what opens and closes one group. */
export interface IToggleComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Grid.Grouping.Ui.Toggle.Button`. */
    onRenderButton: (props: IToggleButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IToggleComponents}. */
export const ToggleComponents: IToggleComponents = {
    onRender: props => <div {...props} />,
    onRenderButton: props => <ToggleButton {...props} />,
};
