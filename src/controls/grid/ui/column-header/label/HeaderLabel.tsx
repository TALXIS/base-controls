import { useMemo } from "react";
import { HeaderLabelComponents, IHeaderLabelComponents } from "./components";
import { getHeaderLabelStyles } from "./styles";
import { LabelText } from "./text";

export interface IHeaderLabelProps {
    /** What the column is called. */
    name?: string;
    components?: Partial<IHeaderLabelComponents>;
}

const HeaderLabelRoot = (props: IHeaderLabelProps) => {
    const components = { ...HeaderLabelComponents, ...props.components };
    const styles = useMemo(() => getHeaderLabelStyles(), []);

    return components.onRender({ className: styles.label, text: props.name });
};

/** What a column is called. */
export const HeaderLabel = Object.assign(HeaderLabelRoot, {
    Text: LabelText,
});
