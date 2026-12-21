import { useMemo } from "react";
import { useTheme } from "@theme";
import { IRecordCountComponents, RecordCountComponents } from "./components";
import { getRecordCountStyles } from "./styles";

/** Props for the record count, as plain UI. */
export interface IRecordCountProps {
    /** Which records the page shows, e.g. "1 - 25 of 120". */
    text: string;
    /** Replacements for its slots. */
    components?: Partial<IRecordCountComponents>;
}

/** The record range of the page, as text. */
export const RecordCount = (props: IRecordCountProps) => {
    const components = { ...RecordCountComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getRecordCountStyles(theme), [theme]);
    return components.onRender({ className: styles.datasetControlRecordCount, text: props.text });
};
