import { mergeStyleSets } from "@fluentui/react";
import { IFormV2UiSectionBodyContext } from "../section";


export const CELL_LABEL_DEFAULT_WIDTH = 115;
//default in Power Apps
const CELL_DEFAULT_LABEL_COLLAPSE_BREAKPOINT = 371;

interface ICellStylesParameters {
    label?: string | null
    rowspan?: number;
    section?: IFormV2UiSectionBodyContext | null,
    hidden?: boolean;
}

const getLabelWidth = (parameters: { section?: IFormV2UiSectionBodyContext | null, cellLabelPosition: "Top" | "Left", cellLabel?: string | null }): string | undefined => {
    const { section, cellLabelPosition, cellLabel } = parameters;

    if (!cellLabel || cellLabelPosition === 'Top') return undefined;
    return section?.labelWidth ? `${section.labelWidth}px` : `${CELL_LABEL_DEFAULT_WIDTH}px`;
}


export const getCellLabelPosition = (section?: IFormV2UiSectionBodyContext | null) => {
    const { cellLabelPosition = 'Left', containerWidth, cellLabelCollapseBreakpoint = CELL_DEFAULT_LABEL_COLLAPSE_BREAKPOINT } = section ?? {};

    if (cellLabelPosition !== 'Left') {
        return 'Top';
    }

    return (containerWidth ?? 0) < cellLabelCollapseBreakpoint ? 'Top' : 'Left';
}


export const getFormV2UiCellStyles = (parameters: ICellStylesParameters) => {
    const { section, rowspan = 1 } = parameters;
    const cellLabelPosition = getCellLabelPosition(section);
    const labelWidth = getLabelWidth({ section, cellLabelPosition, cellLabel: parameters.label });

    return mergeStyleSets({
        cell: {
            display: 'flex',
            flexDirection: cellLabelPosition === 'Top' ? 'column' : 'row',
            gap: 5,
            height: '100%',
            gridRow: `span ${rowspan}`,
            ...(parameters.hidden ? { display: 'none' } : {}),
        },
        label: {
            width: labelWidth,
        },
        cellControl: {
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            gap: 5,
        },
    })
}