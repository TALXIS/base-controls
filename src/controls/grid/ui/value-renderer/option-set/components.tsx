import type { IOptionSetOptionRenderProps } from "./OptionSet";
import { OptionSetOption } from "./option";

/** The replaceable pieces of an option set. */
export interface IOptionSetComponents {
    /** What the options are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** One option; defaults to `Grid.Ui.ValueRenderer.OptionSet.Option`. */
    onRenderOption: (props: IOptionSetOptionRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IOptionSetComponents}. */
export const OptionSetComponents: IOptionSetComponents = {
    onRender: props => <div {...props} />,
    onRenderOption: props => <OptionSetOption {...props} />,
};
