/** The replaceable pieces of {@link RecordSelectorFrame}. */
export interface ISelectorFrameComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ISelectorFrameComponents}. */
export const SelectorFrameComponents: ISelectorFrameComponents = {
    onRender: props => <div {...props} />,
};
