/** The replaceable pieces of the cover over the Gantt. */
export interface IOverlayComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link IOverlayComponents}. */
export const OverlayComponents: IOverlayComponents = {
    onRender: props => <div {...props} />,
};
