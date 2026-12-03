import { Icon, Text } from "@fluentui/react";

/** What the icon is handed. */
export interface ITaskChecklistUiProgressIconRenderProps {
    className: string;
    /** Whether every item is done. */
    isCompleted: boolean;
}

/** What the text is handed. */
export interface ITaskChecklistUiProgressTextRenderProps {
    className: string;
    completedCount: number;
    totalCount: number;
}

/** The replaceable pieces of {@link ChecklistProgress}. */
export interface ITaskChecklistUiProgressComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderIcon: (props: ITaskChecklistUiProgressIconRenderProps) => JSX.Element | null;
    /** Such as `2/5`. */
    onRenderText: (props: ITaskChecklistUiProgressTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ITaskChecklistUiProgressComponents}. */
export const TaskChecklistUiProgressComponents: ITaskChecklistUiProgressComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <Icon className={props.className} iconName="Completed" />,
    onRenderText: props => <Text className={props.className}>{`${props.completedCount}/${props.totalCount}`}</Text>,
};
