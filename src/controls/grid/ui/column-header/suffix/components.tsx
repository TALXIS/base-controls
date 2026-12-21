/** The replaceable pieces of what a column header draws after the name. */
export interface IHeaderSuffixComponents {
    /** What they are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IHeaderSuffixComponents}. */
export const HeaderSuffixComponents: IHeaderSuffixComponents = {
    onRender: props => <div {...props} />,
};
