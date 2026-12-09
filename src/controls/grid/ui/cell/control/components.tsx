/** The replaceable pieces of the room a cell's value is drawn in. */
export interface ICellControlComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ICellControlComponents}. */
export const CellControlComponents: ICellControlComponents = {
    onRender: props => <div {...props} />,
};
