/** The replaceable pieces of the footer's end region. */
export interface IFooterEndComponents {
    /** The box of the footer's end region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFooterEndComponents}. */
export const FooterEndComponents: IFooterEndComponents = {
    onRender: props => <div {...props} />,
};
