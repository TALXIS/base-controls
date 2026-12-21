/** The replaceable pieces of the element a cell's content is drawn in. */
export interface ICellContainerComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ICellContainerComponents}. */
export const CellContainerComponents: ICellContainerComponents = {
    onRender: props => <div {...props} />,
};
