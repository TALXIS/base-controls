import { ProgressIcon } from "./icon";
import { ProgressText } from "./text";

/** What the icon is handed. */
export interface IProgressIconRenderProps {
    className: string;
    /** Whether every item is done. */
    isCompleted: boolean;
}

/** What the text is handed. */
export interface IProgressTextRenderProps {
    className: string;
    completedCount: number;
    totalCount: number;
}

/** The replaceable pieces of {@link ChecklistProgress}. */
export interface IProgressComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `TaskGrid.TaskChecklist.Ui.Progress.Icon`. */
    onRenderIcon: (props: IProgressIconRenderProps) => JSX.Element | null;
    /** Such as `2/5`; defaults to `TaskGrid.TaskChecklist.Ui.Progress.Text`. */
    onRenderText: (props: IProgressTextRenderProps) => JSX.Element | null;
}

/** The defaults for {@link IProgressComponents}. */
export const ProgressComponents: IProgressComponents = {
    onRender: props => <div {...props} />,
    onRenderIcon: props => <ProgressIcon {...props} />,
    onRenderText: props => <ProgressText {...props} />,
};
