import { CommandBar as FluentCommandBar, CommandBarButton, type IButtonProps, type ICommandBarItemProps, type IComponentAsProps } from "@fluentui/react";
import { withButtonLoading } from "@legacy";

/** Where the form's save is. */
export type FormSaveState = 'save' | 'saving' | 'saved';

/** What the form's ribbon is handed. */
export interface IRibbonRenderProps {
    className: string;
    saveState: FormSaveState;
    saveText: string;
    /** Set while the record has unsaved changes. */
    unsavedChangesText?: string;
    onSave: () => void;
}

const SaveButton = withButtonLoading(CommandBarButton);
const SaveCommandButton = (props: IComponentAsProps<ICommandBarItemProps>) => <SaveButton {...props as IButtonProps} isLoading={!!props.isLoading} />;

/** A command bar with the save button, and the unsaved changes warning on its far side. */
export const CommandBar = (props: IRibbonRenderProps) => <FluentCommandBar
    className={props.className}
    items={[{
        key: 'save',
        text: props.saveText,
        iconProps: { iconName: props.saveState === 'saved' ? 'SkypeCircleCheck' : 'Save' },
        isLoading: props.saveState === 'saving',
        commandBarButtonAs: SaveCommandButton,
        onClick: () => props.onSave(),
    }]}
    farItems={props.unsavedChangesText === undefined ? [] : [{
        key: 'unsaved-changes',
        text: props.unsavedChangesText,
        iconProps: { iconName: 'Warning' },
        disabled: true,
    }]} />;
