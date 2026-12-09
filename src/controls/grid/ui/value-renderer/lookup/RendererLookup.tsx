import { useMemo } from "react";
import { getRendererLookupStyles } from "./styles";

export interface IRendererLookupProps {
    children: JSX.Element[];
}

/** What holds a lookup's links, in a row that wraps. */
export const RendererLookup = (props: IRendererLookupProps) => {
    const styles = useMemo(() => getRendererLookupStyles(), []);
    return <div className={styles.lookupRoot}>{props.children}</div>;
};
