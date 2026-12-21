/** The replaceable pieces of what a column header draws before what names it. */
export interface IHeaderPrefixComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderPrefixComponents}. */
export const HeaderPrefixComponents: IHeaderPrefixComponents = {
    onRender: props => <div {...props} />,
};
