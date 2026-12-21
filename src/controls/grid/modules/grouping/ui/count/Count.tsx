import { useMemo } from "react";
import { IAlignment } from "@core";
import { CountComponents, ICountComponents } from "./components";
import { getCountStyles } from "./styles";
import { CountText } from "./text";

export interface ICountProps {
    count: number;
    /** Which edge the cell's value reads from. */
    alignment?: IAlignment;
    components?: Partial<ICountComponents>;
}

const CountRoot = (props: ICountProps) => {
    const { alignment = 'left' } = props;
    const styles = useMemo(() => getCountStyles(alignment), [alignment]);
    const components = { ...CountComponents, ...props.components };

    return components.onRender({ className: styles.count, count: props.count });
};

/** How many records a group holds. */
export const Count = Object.assign(CountRoot, {
    Text: CountText,
});
