import { useMemo } from "react";
import { Link } from "@fluentui/react";
import { useLineClamp } from "../useLineClamp";
import { getRendererLinkStyles } from "./styles";

export interface IRendererLinkProps {
    text: string | null;
    /** Where it navigates to. Without one it is a link that only calls back. */
    href?: string;
    onClick?: () => void;
    isMultiline?: boolean;
    /** Whether the row grows to fit the value, up to six lines. */
    isAutoHeight?: boolean;
}

/** A value as a link: an address it navigates to, a record it opens, or neither. */
export const RendererLink = (props: IRendererLinkProps) => {
    const { ref, lines } = useLineClamp(!!props.isMultiline, !!props.isAutoHeight);
    const styles = useMemo(() => getRendererLinkStyles(!!props.isMultiline, lines), [props.isMultiline, lines]);

    const onClick = (event: React.MouseEvent<HTMLElement>) => {
        if (!props.onClick) {
            return;
        }
        //a click that opens a record is not navigation the browser should also try
        event.preventDefault();
        event.stopPropagation();
        props.onClick();
    };

    return <Link
        ref={ref}
        className={styles.link}
        href={props.href}
        //the frame the host put the grid in is rarely where an address belongs
        target={props.href ? '_blank' : undefined}
        title={props.text ?? undefined}
        onClick={onClick}>
        {props.text}
    </Link>;
};
