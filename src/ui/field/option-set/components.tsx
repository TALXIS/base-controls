import { Text } from "@fluentui/react";

/** The tag. */
export interface IFieldOptionSetRenderProps {
    className: string;
    /** The colour it is tinted with. */
    color: string;
    /** The label. */
    children: React.ReactNode;
}

/** The replaceable pieces of an option tag. */
export interface IFieldOptionSetComponents {
    onRender: (props: IFieldOptionSetRenderProps) => JSX.Element | null;
    onRenderLabel: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The defaults for {@link IFieldOptionSetComponents}. */
export const FieldOptionSetComponents: IFieldOptionSetComponents = {
    onRender: props => <Text className={props.className}>{props.children}</Text>,
    onRenderLabel: props => <span {...props} />,
};
