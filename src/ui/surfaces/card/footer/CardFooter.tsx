import { ReactNode, useMemo } from "react";
import { getClassNames } from "@core";
import { useTheme } from "@theme";
import { ICardFooterComponents, CardFooterComponents } from "./components";
import { getCardFooterStyles } from "./styles";
import { FooterStart } from "./start";
import { FooterEnd } from "./end";

export interface ICardFooterProps {
    /** A `Card.Footer.Start` and a `Card.Footer.End`. */
    children?: ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardFooterComponents>;
}

const CardFooterRoot = (props: ICardFooterProps) => {
    const components = { ...CardFooterComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCardFooterStyles(theme), [theme]);
    return components.onRender({ className: getClassNames([styles.cardFooter, props.className]), children: props.children });
};

/** The row at the bottom of the card, its start and end apart. */
export const CardFooter = Object.assign(CardFooterRoot, {
    /** The start, such as a status or a hint. */
    Start: FooterStart,
    /** The end, such as its buttons. */
    End: FooterEnd,
});
