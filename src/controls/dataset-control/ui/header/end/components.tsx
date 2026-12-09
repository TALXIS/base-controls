/** The replaceable pieces of the header's end region. */
export interface IHeaderEndComponents {
    /** The box of the header's end region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderEndComponents}. */
export const HeaderEndComponents: IHeaderEndComponents = {
    onRender: props => <div {...props} />,
};
