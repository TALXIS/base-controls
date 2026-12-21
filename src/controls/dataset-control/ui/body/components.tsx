/** The replaceable pieces of the body. */
export interface IBodyComponents {
    /** The box of the body. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IBodyComponents}. */
export const BodyComponents: IBodyComponents = {
    onRender: props => <div {...props} />,
};
