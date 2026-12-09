import { IDataProviderEventListeners } from "@talxis/client-libraries";
import { useRerender } from "@core";
import { useEventEmitter } from "@core/hooks/useEventEmitter";
import { useGridService } from "../../../../useGridService";
import { useGridModule } from "../../../../useGridModule";
import { HeaderRoot, IColumnHeaderParams } from "../../../../adapters/column-header/root/HeaderRoot";
import { HeaderThemeAdapter } from "../../../../adapters/column-header/theme/HeaderThemeAdapter";
import { IGridRowSelectionState } from "../../RowSelection";
import { IHeaderComponents } from "./components";
import { RowSelectionUi } from "../../ui";

export interface IHeaderProps extends IColumnHeaderParams {
    components?: IHeaderComponents;
}

/** The header of the column the checkboxes live in: what selects every record, and clears them. */
export const Header = (props: IHeaderProps) => {
    const selection = useGridModule('rowSelection');
    const provider = useGridService('provider');
    const { rerender } = useRerender();
    useEventEmitter<IDataProviderEventListeners>(provider, 'onRecordsSelected', rerender);

    const getCheckboxState = (): IGridRowSelectionState => {
        const selectedRecordIds = provider.getSelectedRecordIds({ includeGroupRecordIds: true, includeChildrenRecordIds: false });
        if (selectedRecordIds.length === 0) {
            return 'unchecked';
        }
        if (selectedRecordIds.length === provider.getSortedRecordIds().length) {
            return 'checked';
        }
        return 'indeterminate';
    };

    const onChange = (checked: boolean) => {
        if (checked) {
            selection.selectRecords(provider, provider.getSortedRecordIds());
            return;
        }
        provider.clearSelectedRecordIds();
    };

    //no container: it draws the menu button this column lacks
    return <HeaderRoot {...props}>
        <HeaderThemeAdapter>
            <RowSelectionUi.HeaderCheckbox
                state={getCheckboxState()}
                //drawn only in multiple mode and while there is something to select
                isCheckboxVisible={selection.getMode() === 'multiple' && (provider.getSortedRecordIds().length > 0 || provider.isLoading())}
                onChange={onChange}
                components={props.components?.headerCheckbox} />
        </HeaderThemeAdapter>
    </HeaderRoot>;
};
