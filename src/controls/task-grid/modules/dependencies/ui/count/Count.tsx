import { useTheme } from "@theme";
import { useMemo } from "react";

import { CountComponents, ICountComponents } from "./components";
import { getCountStyles } from "./styles";
import { CountIcon } from "./icon";
import { CountArrow } from "./arrow";
import { CountText } from "./count/CountText";

export interface ICountProps {
    direction: 'predecessors' | 'successors';
    count: number;
    components?: Partial<ICountComponents>;
}

const CountRoot = (props: ICountProps) => {
    const { direction, count } = props;
    const components = { ...CountComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getCountStyles(theme), [theme]);

    if (count === 0) {
        return null;
    }
    return components.onRender({
        className: styles.root,
        children: <>
            {components.onRenderIcon({ className: styles.icon })}
            {components.onRenderArrow({ className: styles.arrow, direction })}
            {components.onRenderCount({ className: styles.count, count })}
        </>,
    });
};

/** How many dependencies a task has in one direction. */
export const Count = Object.assign(CountRoot, {
    /** A link icon before the count. */
    Icon: CountIcon,
    /** An arrow pointing down for predecessors and up for successors. */
    Arrow: CountArrow,
    /** The number of dependencies as text. */
    Count: CountText,
});
