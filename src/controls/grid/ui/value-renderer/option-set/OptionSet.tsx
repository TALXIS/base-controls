import { Fragment, useMemo } from "react";
import { IAlignment } from "@core";
import { OptionSetComponents, IOptionSetComponents } from "./components";
import { getOptionSetStyles } from "./styles";
import { OptionSetOption } from "./option";

export interface IOptionSetProps {
    /** The options to draw, in the order they should read. */
    options: IOptionSetOption[];
    /** How they sit in the space they are given. Left, unless told otherwise. */
    alignment?: IAlignment;
    components?: Partial<IOptionSetComponents>;
}

/** What an option renderer is handed. */
export interface IOptionSetOptionRenderProps {
    option: IOptionSetOption;
}

/** One option, as this component needs it. */
export interface IOptionSetOption {
    /** What it reads as. */
    label: string;
    /** What identifies it, and what tells it apart from the others across renders. */
    value?: string | number;
    /** The colour it is drawn in. Without one it is drawn in the colour of whatever holds it. */
    color?: string;
}

const OptionSetRoot = (props: IOptionSetProps) => {
    const styles = useMemo(() => getOptionSetStyles(props.alignment ?? 'left'), [props.alignment]);
    const components = { ...OptionSetComponents, ...props.components };

    return components.onRender({
        className: styles.optionSetRoot,
        children: props.options.map((option, index) => <Fragment key={option.value ?? `${option.label}-${index}`}>
            {components.onRenderOption({ option: option })}
        </Fragment>),
    });
};

/** A set of options, drawn. */
export const OptionSet = Object.assign(OptionSetRoot, {
    Option: OptionSetOption,
});
