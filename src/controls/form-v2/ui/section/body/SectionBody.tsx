import React, { useMemo } from "react";
import { SectionBodyContext } from "./context";
import { SectionBodyComponents, ISectionBodyComponents } from "./components";
import { getSectionBodyStyles } from "./styles";
import { ILayoutBreakpoints, Layout } from "../../../layout";
import { useCalculatedColumns } from "../../../layout/useCalculatedColumns";
import { BodyBox } from "./box";

export interface ISectionBodyProps {
    /** Cells per row by width; `lg` alone derives the rest. */
    layout?: Partial<ILayoutBreakpoints>;
    labelWidth?: number;
    /** Below this width a cell's label moves above its control. */
    cellLabelCollapseBreakpoint?: number;
    cellLabelPosition?: "Top" | "Left";
    /** The cells. */
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<ISectionBodyComponents>;
}

const SectionBodyRoot = (props: ISectionBodyProps) => {
    const components = { ...SectionBodyComponents, ...props.components };
    const gridRef = React.useRef<HTMLDivElement>(null);
    const cellCount = React.Children.toArray(props.children).filter(child => React.isValidElement(child)).length;
    const breakpoints = { ...Layout.createDefaultColumnBreakpoints({ lg: cellCount, ...props.layout }), ...props.layout };
    const { containerStyles, columnsPerRow, containerWidth } = useCalculatedColumns({ breakpoints, ref: gridRef });
    const styles = useMemo(() => getSectionBodyStyles(), []);
    const { labelWidth, cellLabelPosition, cellLabelCollapseBreakpoint } = props;

    return components.onRender({
        className: styles.grid,
        style: containerStyles,
        rootRef: gridRef,
        children: <SectionBodyContext.Provider value={{ labelWidth, cellLabelPosition, cellLabelCollapseBreakpoint, columnsPerRow, containerWidth }}>
            {props.children}
        </SectionBodyContext.Provider>,
    });
};

/** A section's cells, laid out by the body's width. */
export const SectionBody = Object.assign(SectionBodyRoot, {
    Box: BodyBox,
});
