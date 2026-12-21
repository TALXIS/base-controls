/** The replaceable pieces of the header's start. */
export interface IHeaderStartComponents {
    /** The header's start. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderStartComponents}. */
export const HeaderStartComponents: IHeaderStartComponents = {
    onRender: props => <div {...props} />,
};
