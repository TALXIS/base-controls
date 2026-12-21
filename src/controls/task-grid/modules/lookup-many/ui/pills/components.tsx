import { IPillProps, Pill } from "../pill";
import { PillsOverflow } from "./overflow";

/** What the pills' root is handed. */
export interface IPillsRenderProps {
    className: string;
    /** The element measured for how many pills fit. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
}

/** What the `+N` of the records that do not fit is handed. */
export interface IPillsOverflowRenderProps {
    className: string;
    count: number;
    /** The records it stands for, shown when pointed at; absent while it is measured. */
    list?: JSX.Element | null;
}

/** The replaceable pieces of {@link LookupManyPills}. */
export interface IPillsComponents {
    onRender: (props: IPillsRenderProps) => JSX.Element | null;
    /** One record, also the ones listed under the overflow; defaults to `TaskGrid.LookupMany.Ui.Pill`. */
    onRenderPill: (props: IPillProps) => JSX.Element;
    /** Defaults to `TaskGrid.LookupMany.Ui.Pills.Overflow`. */
    onRenderOverflow: (props: IPillsOverflowRenderProps) => JSX.Element | null;
    /** What the records under the overflow are listed in. */
    onRenderOverflowList: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IPillsComponents}. */
export const PillsComponents: IPillsComponents = {
    onRender: props => <div ref={props.rootRef} className={props.className}>{props.children}</div>,
    onRenderPill: props => <Pill {...props} />,
    onRenderOverflow: props => <PillsOverflow {...props} />,
    onRenderOverflowList: props => <div {...props} />,
};
