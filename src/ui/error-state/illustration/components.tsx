import { Icon } from "@fluentui/react";

/** The error state's drawing. */
export interface IErrorStateIllustrationRenderProps {
    className: string;
}

/** The replaceable pieces of the error state's illustration. */
export interface IErrorStateIllustrationComponents {
    /** The drawing; an unplugged plug by default. */
    onRender: (props: IErrorStateIllustrationRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IErrorStateIllustrationComponents}. */
export const ErrorStateIllustrationComponents: IErrorStateIllustrationComponents = {
    onRender: props => <Icon className={props.className} iconName="PlugDisconnected" aria-hidden />,
};
