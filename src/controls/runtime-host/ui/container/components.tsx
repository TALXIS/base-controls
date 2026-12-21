/** The replaceable pieces of the runtime's box. */
export interface IContainerComponents {
    /** The box the runtime is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IContainerComponents}. */
export const ContainerComponents: IContainerComponents = {
    onRender: props => <div {...props} />,
};
