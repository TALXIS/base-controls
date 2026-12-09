/** The replaceable pieces of the layer the markers are drawn in. */
export interface ILayerComponents {
    /** Covers the timeline and holds every marker. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The defaults for {@link ILayerComponents}. */
export const LayerComponents: ILayerComponents = {
    onRender: props => <div {...props} />,
};
