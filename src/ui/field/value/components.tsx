import { Icon } from "@fluentui/react";

/** The field's icon. */
export interface IFieldValueIconRenderProps {
    className: string;
    iconName: string;
}

/** The replaceable pieces of a row showing one field. */
export interface IFieldValueComponents {
    /** Holds the icon, the label and the value. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Drawn only with an icon name. */
    onRenderIcon: (props: IFieldValueIconRenderProps) => JSX.Element | null;
    onRenderLabel: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The defaults for {@link IFieldValueComponents}. */
export const FieldValueComponents: IFieldValueComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <Icon className={props.className} iconName={props.iconName} />,
    onRenderLabel: props => <span {...props} />,
};
