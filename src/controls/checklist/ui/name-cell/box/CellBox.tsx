import type { INameCellRenderProps } from "../components";

/** The box the name is drawn in. */
export const CellBox = (props: INameCellRenderProps) => <div className={props.className}>{props.children}</div>;
