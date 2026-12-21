import { RangeIcon } from "./icon";

/** The calendar drawn before the range. */
export interface IRangeIconRenderProps {
    className: string;
}

/** The replaceable pieces of the date range. */
export interface IFieldDateRangeComponents {
    /** Holds the icon, the range and the duration. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `Field.DateRange.Icon`. */
    onRenderIcon: (props: IRangeIconRenderProps) => JSX.Element | null;
    onRenderRange: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** A badge with the duration, drawn only when there is one. */
    onRenderDuration: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The defaults for {@link IFieldDateRangeComponents}. */
export const FieldDateRangeComponents: IFieldDateRangeComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <RangeIcon {...props} />,
    onRenderRange: props => <span {...props} />,
    onRenderDuration: props => <span {...props} />,
};
