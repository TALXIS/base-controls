/** The replaceable pieces of what a column header says it is, drawn in. */
export interface IHeaderContentComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderContentComponents}. */
export const HeaderContentComponents: IHeaderContentComponents = {
    onRender: props => <div {...props} />,
};
