import { useTheme } from "@theme";
import { useMemo } from "react";

import { ProgressComponents, IProgressComponents } from "./components";
import { getProgressStyles } from "./styles";
import { ProgressIcon } from "./icon";
import { ProgressText } from "./text";

export interface IProgressProps {
    completedCount: number;
    totalCount: number;
    components?: Partial<IProgressComponents>;
}

const ProgressRoot = (props: IProgressProps) => {
    const { completedCount, totalCount } = props;
    const components = { ...ProgressComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getProgressStyles(theme), [theme]);

    if (totalCount === 0) {
        return null;
    }
    return components.onRender({
        className: styles.root,
        children: <>
            {components.onRenderIcon({ className: completedCount === totalCount ? styles.completedIcon : styles.icon, isCompleted: completedCount === totalCount })}
            {components.onRenderText({ className: styles.text, completedCount, totalCount })}
        </>,
    });
};

/** How far a checklist has got, as `done/total`. */
export const Progress = Object.assign(ProgressRoot, {
    /** A completed icon before the text. */
    Icon: ProgressIcon,
    /** The progress as `done/total`. */
    Text: ProgressText,
});
