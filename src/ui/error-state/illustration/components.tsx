import { IllustrationIcon } from "./icon";

/** The error state's drawing. */
export interface IStateIllustrationRenderProps {
    className: string;
}

/** The replaceable pieces of the error state's illustration. */
export interface IStateIllustrationComponents {
    /** The drawing; defaults to `ErrorState.Illustration.Icon`, an unplugged plug. */
    onRender: (props: IStateIllustrationRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IStateIllustrationComponents}. */
export const StateIllustrationComponents: IStateIllustrationComponents = {
    onRender: props => <IllustrationIcon {...props} />,
};
