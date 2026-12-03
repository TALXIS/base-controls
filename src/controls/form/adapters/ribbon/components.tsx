import { CommandBar, CommandBarButton, type IButtonProps, type ICommandBarItemProps, type IComponentAsProps } from "@fluentui/react";
import { withButtonLoading } from "@legacy";

/** Where the form's save is. */
export type FormSaveState = 'save' | 'saving' | 'saved';

/** What the form's ribbon is handed. */
export interface IFormRibbonRenderProps {
    className: string;
    saveState: FormSaveState;
    saveText: string;
    /** Set while the record has unsaved changes. */
    unsavedChangesText?: string;
    onSave: () => void;
}

/** The replaceable pieces of the form's ribbon. */
export interface IFormRibbonComponents {
    onRender: (props: IFormRibbonRenderProps) => JSX.Element | null;
}

const SaveButton = withButtonLoading(CommandBarButton);
const SaveCommandButton = (props: IComponentAsProps<ICommandBarItemProps>) => <SaveButton {...props as IButtonProps} isLoading={!!props.isLoading} />;

/** The defaults for {@link IFormRibbonComponents}. */
export const FormRibbonComponents: IFormRibbonComponents = {
    onRender: props => <CommandBar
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
        }]} />,
};
