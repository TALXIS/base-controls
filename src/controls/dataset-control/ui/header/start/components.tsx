/** The replaceable pieces of the header's start region. */
export interface IHeaderStartComponents {
    /** The box of the header's start region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderStartComponents}. */
export const HeaderStartComponents: IHeaderStartComponents = {
    onRender: props => <div {...props} />,
};
