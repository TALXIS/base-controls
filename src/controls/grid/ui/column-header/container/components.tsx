/** The replaceable pieces of the element a column header's content is drawn in. */
export interface IHeaderContainerComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderContainerComponents}. */
export const HeaderContainerComponents: IHeaderContainerComponents = {
    onRender: props => <div {...props} />,
};
