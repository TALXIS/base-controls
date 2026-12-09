/** The replaceable pieces of the footer's end. */
export interface IFooterEndComponents {
    /** The footer's end. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFooterEndComponents}. */
export const FooterEndComponents: IFooterEndComponents = {
    onRender: props => <div {...props} />,
};
