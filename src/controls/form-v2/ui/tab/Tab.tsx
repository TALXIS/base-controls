import React, { useMemo } from "react";
import { TabContext } from "./context";
import { TabComponents, ITabComponents } from "./components";
import { ILayoutBreakpoints, Layout } from "../../layout";
import { useCalculatedColumns } from "../../layout/useCalculatedColumns";
import { getTabStyles } from "./styles";
import { TabBox } from "./box";

export interface ITabProps {
    name: string;
    /** Columns per row by width; `lg` alone derives the rest. */
    layout?: Partial<ILayoutBreakpoints>;
    /** Hides the tab with CSS; what is inside stays mounted. */
    hidden?: boolean;
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<ITabComponents>;
}

const TabRoot = (props: ITabProps) => {
    const components = { ...TabComponents, ...props.components };
    const containerRef = React.useRef<HTMLDivElement>(null);
    const columnCount = React.Children.toArray(props.children).filter(child => React.isValidElement(child)).length;
    const breakpoints = { ...Layout.createDefaultColumnBreakpoints({ lg: columnCount, ...props.layout }), ...props.layout };
    const styles = useMemo(() => getTabStyles(!!props.hidden), [props.hidden]);
    const { containerStyles, columnsPerRow } = useCalculatedColumns({ breakpoints, ref: containerRef });

    return <TabContext.Provider value={{ columnsPerRow }}>
        {components.onRender({
            className: styles.tab,
            style: containerStyles,
            rootRef: containerRef,
            name: props.name,
            children: props.children,
        })}
    </TabContext.Provider>;
};

/** One tab's content: its columns, laid out by the tab's width. */
export const Tab = Object.assign(TabRoot, {
    Box: TabBox,
});
