/** The replaceable pieces of the header's end. */
export interface IHeaderEndComponents {
    /** The header's end. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderEndComponents}. */
export const HeaderEndComponents: IHeaderEndComponents = {
    onRender: props => <div {...props} />,
};
