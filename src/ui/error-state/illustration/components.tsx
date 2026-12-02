/** The replaceable pieces of the error state's illustration. */
export interface IErrorStateIllustrationComponents {
    /** The drawing; its `children` are the window and the error badge. */
    onRender: (props: React.SVGProps<SVGSVGElement>) => JSX.Element | null;
}

/** The defaults for {@link IErrorStateIllustrationComponents}. */
export const ErrorStateIllustrationComponents: IErrorStateIllustrationComponents = {
    onRender: props => <svg {...props} />,
};
