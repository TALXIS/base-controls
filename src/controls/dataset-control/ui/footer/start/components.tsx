/** The replaceable pieces of the footer's start region. */
export interface IFooterStartComponents {
    /** The box of the footer's start region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFooterStartComponents}. */
export const FooterStartComponents: IFooterStartComponents = {
    onRender: props => <div {...props} />,
};
