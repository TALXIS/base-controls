import { useMemo } from "react";
import { useLineClamp } from "../useLineClamp";
import { getRendererTextStyles } from "./styles";

export interface IRendererTextProps {
    text: string | null;
    isMultiline?: boolean;
    /** Whether the row grows to fit the value, up to six lines. */
    isAutoHeight?: boolean;
    /** Whether this is a placeholder for an empty value. */
    isPlaceholder?: boolean;
}

/** A value as text. */
export const RendererText = (props: IRendererTextProps) => {
    const { ref, lines } = useLineClamp(!!props.isMultiline, !!props.isAutoHeight);
    const styles = useMemo(
        () => getRendererTextStyles(!!props.isMultiline, !!props.isPlaceholder, lines),
        [props.isMultiline, props.isPlaceholder, lines]);
    //the whole of it on hover, for text the cell had to clip
    return <span ref={ref} className={styles.text} title={props.text ?? undefined}>{props.text}</span>;
};
