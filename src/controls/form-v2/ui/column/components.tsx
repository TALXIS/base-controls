/** The replaceable pieces of a column. */
export interface IColumnComponents {
    /** The column's box, stacking its sections. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IColumnComponents}. */
export const ColumnComponents: IColumnComponents = {
    onRender: props => <div {...props} />,
};
