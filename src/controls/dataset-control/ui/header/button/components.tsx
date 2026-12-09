import { CommandButton } from "./command-button";

/** What a header button is handed. */
export interface IHeaderButtonRenderProps {
    className: string;
    text: string;
    iconName: string;
    /** Whether only the icon is drawn, with the text as a tooltip. */
    isCompact: boolean;
    disabled?: boolean;
    onClick: () => void;
}

/** The replaceable pieces of a header button. */
export interface IHeaderButtonComponents {
    /** The button; defaults to `DatasetControl.Ui.Header.Button.CommandButton`. */
    onRender: (props: IHeaderButtonRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IHeaderButtonComponents}. */
export const HeaderButtonComponents: IHeaderButtonComponents = {
    onRender: props => <CommandButton {...props} />,
};
