import { ErrorBoundary, IErrorBoundaryProps } from "@core";
import { ErrorStateRoot, IErrorStateProps } from "./ErrorState";

export interface IErrorStateBoundaryProps extends Omit<IErrorBoundaryProps, 'fallback'>, Pick<IErrorStateProps, 'onOpenDetails' | 'components'> { }

/** An `ErrorBoundary` that shows its error in an `ErrorState`. */
export const ErrorStateBoundary = (props: IErrorStateBoundaryProps) => {
    const { onOpenDetails, components, ...boundary } = props;
    return <ErrorBoundary {...boundary} fallback={error => <ErrorStateRoot message={error.title} details={error.details} onRetry={error.onRetry} onOpenDetails={onOpenDetails} components={components} />} />;
};
