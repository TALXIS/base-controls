/** The replaceable pieces of the footer. */
export interface IFooterComponents {
    /** The box of the footer. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IFooterComponents}. */
export const FooterComponents: IFooterComponents = {
    onRender: props => <div {...props} />,
};
