/** The replaceable pieces of the footer's start. */
export interface IFooterStartComponents {
    /** The footer's start. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFooterStartComponents}. */
export const FooterStartComponents: IFooterStartComponents = {
    onRender: props => <div {...props} />,
};
