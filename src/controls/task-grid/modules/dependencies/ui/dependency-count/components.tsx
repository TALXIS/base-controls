import { Icon, Text } from "@fluentui/react";

/** What the link icon is handed. */
export interface IDependenciesUiCountIconRenderProps {
    className: string;
}

/** What the arrow is handed. */
export interface IDependenciesUiCountArrowRenderProps {
    className: string;
    direction: 'predecessors' | 'successors';
}

/** What the number is handed. */
export interface IDependenciesUiCountCountRenderProps {
    className: string;
    count: number;
}

/** The replaceable pieces of {@link DependencyCount}. */
export interface IDependenciesUiCountComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderIcon: (props: IDependenciesUiCountIconRenderProps) => JSX.Element | null;
    /** Points down for predecessors and up for successors. */
    onRenderArrow: (props: IDependenciesUiCountArrowRenderProps) => JSX.Element | null;
    onRenderCount: (props: IDependenciesUiCountCountRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IDependenciesUiCountComponents}. */
export const DependenciesUiCountComponents: IDependenciesUiCountComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <Icon className={props.className} iconName="Link" />,
    onRenderArrow: props => <Icon className={props.className} iconName={props.direction === 'predecessors' ? 'SortDown' : 'SortUp'} />,
    onRenderCount: props => <Text className={props.className}>{props.count}</Text>,
};
