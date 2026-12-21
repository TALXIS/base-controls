import { Icon as FluentIcon } from "@fluentui/react";
import type { IGridSortingIconRenderProps } from "../../components";

/** An arrow pointing the way the column is sorted. */
export const Icon = (props: IGridSortingIconRenderProps) => <FluentIcon iconName={props.descending ? 'SortDown' : 'SortUp'} />;
