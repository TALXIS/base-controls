import { Icon, IIconProps } from "@fluentui/react";

/** The replaceable pieces of the error state's illustration. */
export interface IErrorStateIllustrationComponents {
    /** The drawing; a `PlugDisconnected` icon by default. */
    onRender: (props: IIconProps) => JSX.Element | null;
}

/** The defaults for {@link IErrorStateIllustrationComponents}. */
export const ErrorStateIllustrationComponents: IErrorStateIllustrationComponents = {
    onRender: props => <Icon {...props} />,
};
