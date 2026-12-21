/** The replaceable pieces of the container. */
export interface IContainerComponents {
    /** The control's outer box. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IContainerComponents}. */
export const ContainerComponents: IContainerComponents = {
    onRender: props => <div {...props} />,
};
