import { IOptionSetRendererOptionRenderProps } from "./OptionSetRenderer";
import { Option } from "./option";

/** The replaceable pieces of an option set. */
export interface IOptionSetRendererComponents {
    /** What the options are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** One option. */
    onRenderOption: (props: IOptionSetRendererOptionRenderProps) => JSX.Element;
}

/** The defaults for {@link IOptionSetRendererComponents}. */
export const OptionSetRendererComponents: IOptionSetRendererComponents = {
    onRender: props => <div {...props} />,
    onRenderOption: props => <Option {...props} />,
};
