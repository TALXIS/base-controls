import type { ILineRenderProps } from "../components";

/** A solid or dashed stroke in the marker's colour. */
export const LineStroke = (props: ILineRenderProps) => <div className={props.className} style={{ background: props.lineStyle === 'solid' ? props.color : `repeating-linear-gradient(to bottom, ${props.color} 0 6px, transparent 6px 11px)` }} />;
