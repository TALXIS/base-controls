import { Field, TooltipHost } from "@ui";
import { ILookupManyUiPillProps, LookupManyUiPill } from "../lookup-many-pill";

/** What the pills' root is handed. */
export interface ILookupManyUiPillsRenderProps {
    className: string;
    /** The element measured for how many pills fit. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
}

/** What the `+N` of the records that do not fit is handed. */
export interface ILookupManyUiPillsOverflowRenderProps {
    className: string;
    count: number;
    /** The records it stands for, shown when pointed at; absent while it is measured. */
    list?: JSX.Element | null;
}

/** The replaceable pieces of {@link LookupManyPills}. */
export interface ILookupManyUiPillsComponents {
    onRender: (props: ILookupManyUiPillsRenderProps) => JSX.Element | null;
    /** One record, also the ones listed under the overflow. */
    onRenderPill: (props: ILookupManyUiPillProps) => JSX.Element;
    onRenderOverflow: (props: ILookupManyUiPillsOverflowRenderProps) => JSX.Element | null;
    /** What the records under the overflow are listed in. */
    onRenderOverflowList: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ILookupManyUiPillsComponents}. */
export const LookupManyUiPillsComponents: ILookupManyUiPillsComponents = {
    onRender: props => <div ref={props.rootRef} className={props.className}>{props.children}</div>,
    onRenderPill: props => <LookupManyUiPill {...props} />,
    onRenderOverflow: props => props.list
        ? <TooltipHost closeDelay={300} content={props.list}><Field.OptionSet label={`+${props.count}`} className={props.className} /></TooltipHost>
        : <Field.OptionSet label={`+${props.count}`} className={props.className} />,
    onRenderOverflowList: props => <div {...props} />,
};
