import { FixedSizeList } from "react-window";
import type { ISelectorListRenderProps } from "../components";

/** A react-window list drawing only the records in view. */
export const ListWindow = (props: ISelectorListRenderProps) => <FixedSizeList className={props.className} itemCount={props.recordCount} itemSize={props.recordHeight} height={props.height} width={props.width}>
    {({ index, style }) => <>{props.renderRecord(index, style)}</>}
</FixedSizeList>;
