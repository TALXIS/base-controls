import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { ICardHeaderComponents, CardHeaderComponents } from "./components";
import { getCardHeaderStyles } from "./styles";
import { HeaderStart } from "./start";
import { HeaderEnd } from "./end";

export interface ICardHeaderProps {
    /** A `Card.Header.Start` and a `Card.Header.End`. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardHeaderComponents>;
}

const CardHeaderRoot = (props: ICardHeaderProps) => {
    const components = { ...CardHeaderComponents, ...props.components };
    const styles = useMemo(() => getCardHeaderStyles(), []);
    return components.onRender({ className: getClassNames([styles.cardHeader, props.className]), children: props.children });
};

/** The row at the top of the card, its start and end apart. */
export const CardHeader = Object.assign(CardHeaderRoot, {
    /** The start, holding the title. */
    Start: HeaderStart,
    /** The end, such as its buttons. */
    End: HeaderEnd,
});
