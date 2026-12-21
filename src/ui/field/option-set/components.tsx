import { OptionTag } from "./tag";

/** The tag. */
export interface IFieldOptionSetRenderProps {
    /** Placement from what holds the tag, over its own. */
    className?: string;
    /** The colour it is tinted with. */
    color: string;
    /** The label. */
    children: React.ReactNode;
}

/** The replaceable pieces of an option tag. */
export interface IFieldOptionSetComponents {
    /** The tag; defaults to `Field.OptionSet.Tag`. */
    onRender: (props: IFieldOptionSetRenderProps) => JSX.Element | null;
    onRenderLabel: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The defaults for {@link IFieldOptionSetComponents}. */
export const FieldOptionSetComponents: IFieldOptionSetComponents = {
    onRender: props => <OptionTag {...props} />,
    onRenderLabel: props => <span {...props} />,
};
