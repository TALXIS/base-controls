import { useTheme } from '@theme';
import * as React from 'react';

import { EDIT_COLUMNS_WIDTH, QUICK_FIND_WIDTH, RIBBON_WIDTH, VIEW_SWITCHER_WIDTH } from '../../layout';
import { getSkeletonShimmerStyles } from './styles';

/** What the placeholder is shaped like. */
export interface ISkeletonShimmerProps {
    /** Container height. Left unset, the placeholder is as tall as its rows. */
    height?: string;
    /**
     * Flex spec per column, the first of which is drawn as a control column. Defaults to the six columns
     * of a task grid: checkbox, name, status, assignee, due date, priority.
     */
    columns?: string[];
    /** How many rows the placeholder draws; defaults to 5 without a `height` and 20 with one. */
    rowCount?: number;
    /** The ribbon above the columns. */
    showHeader?: boolean;
    /** The bar below the rows, where a record count and the pagination sit. */
    showFooter?: boolean;
}

const DEFAULT_COLUMNS = ['0 0 32px', '2 1 0', '1 1 0', '1 1 0', '1 1 0', '1 1 0'];
const FIXED_HEIGHT_ROW_COUNT = 20;
//as tall as a Power Apps subgrid showing five records
const AUTO_HEIGHT_ROW_COUNT = 5;

//how much of each column the shimmer fills, indexed modulo their length so a column count other than the
//default still resolves a ratio. Index 0 is the control column, which draws a box instead of a line
const COLUMN_HEADER_FILL = [0, 0.50, 0.60, 0.55, 0.70, 0.50];
const ROW_PATTERNS = [
    [0, 0.70, 0.60, 0.80, 0.50, 0.70],
    [0, 0.50, 0.90, 0.40, 0.70, 0.60],
    [0, 0.85, 0.50, 0.60, 0.60, 0.90],
    [0, 0.60, 0.70, 0.90, 0.80, 0.50],
    [0, 0.90, 0.40, 0.70, 0.50, 0.80],
];

/** A shimmering placeholder shaped like a ribbon, a grid and a footer. */
export const SkeletonShimmer = (props: ISkeletonShimmerProps) => {
    const theme = useTheme();
    //the rows only grow into a container with a height of its own; without one they define it themselves
    const styles = React.useMemo(() => getSkeletonShimmerStyles(theme, !!props.height, props.height === '100%'), [theme, props.height]);
    const columns = props.columns ?? DEFAULT_COLUMNS;
    const rowCount = props.rowCount ?? (props.height ? FIXED_HEIGHT_ROW_COUNT : AUTO_HEIGHT_ROW_COUNT);
    const showHeader = props.showHeader ?? true;
    const showFooter = props.showFooter ?? true;

    const renderColumnCell = (flex: string, columnIndex: number, fill: number) => {
        return (
            <div key={columnIndex} className={styles.columnCell} style={{ flex }}>
                {columnIndex === 0
                    ? <div className={styles.checkboxShimmer} />
                    : <div className={styles.shimmerLine} style={{ width: `${fill * 100}%` }} />
                }
            </div>
        );
    };

    return (
        <div className={styles.datasetControlSkeleton} style={{ height: props.height }}>
            {showHeader &&
                <div className={styles.header}>
                    <div className={styles.headerLeft}>
                        <div className={styles.headerPill} style={{ width: VIEW_SWITCHER_WIDTH }} />
                    </div>
                    <div className={styles.headerRight}>
                        <div className={styles.headerPill} style={{ width: RIBBON_WIDTH }} />
                        <div className={styles.headerPill} style={{ width: EDIT_COLUMNS_WIDTH }} />
                        <div className={styles.headerPill} style={{ width: QUICK_FIND_WIDTH }} />
                    </div>
                </div>
            }

            <div className={styles.columnHeaderRow}>
                {columns.map((flex, columnIndex) => renderColumnCell(flex, columnIndex, COLUMN_HEADER_FILL[columnIndex % COLUMN_HEADER_FILL.length]))}
            </div>

            <div className={styles.rows}>
                {Array.from({ length: rowCount }, (_, rowIndex) => {
                    const pattern = ROW_PATTERNS[rowIndex % ROW_PATTERNS.length];
                    return (
                        <div key={rowIndex} className={styles.row}>
                            {columns.map((flex, columnIndex) => renderColumnCell(flex, columnIndex, pattern[columnIndex % pattern.length]))}
                        </div>
                    );
                })}
            </div>
            {showFooter &&
                <div className={styles.footer}>
                    <div className={styles.headerPill} style={{ width: 110 }} />
                </div>
            }
        </div>
    );
};
