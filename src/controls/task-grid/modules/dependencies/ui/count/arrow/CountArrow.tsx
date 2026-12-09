import { Icon } from "@fluentui/react";
import type { ICountArrowRenderProps } from "../components";

/** An arrow pointing down for predecessors and up for successors. */
export const CountArrow = (props: ICountArrowRenderProps) => <Icon className={props.className} iconName={props.direction === 'predecessors' ? 'SortDown' : 'SortUp'} />;
