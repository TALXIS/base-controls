import { useTheme } from "@theme";
import { useMemo } from "react";

import { TotalValueComponents, ITotalValueComponents } from "./components";
import { getTotalValueStyles } from "./styles";
import { ValueLabel } from "./label";
import { ValueText } from "./value";

export interface ITotalValueProps {
    /** What the total is of. */
    label?: string;
    /** The total, formatted. */
    value?: string;
    components?: Partial<ITotalValueComponents>;
}

const TotalValueRoot = (props: ITotalValueProps) => {
    const components = { ...TotalValueComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getTotalValueStyles(theme), [theme]);

    return components.onRender({
        className: styles.total,
        children: <>
            {props.label && components.onRenderLabel({ className: styles.label, text: props.label })}
            {components.onRenderValue({ className: styles.value, text: props.value })}
        </>,
    });
};

/** What a total reads as: what it is a total of, and the total itself. */
export const TotalValue = Object.assign(TotalValueRoot, {
    /** What the total is of. */
    Label: ValueLabel,
    /** The total, formatted. */
    Value: ValueText,
});
