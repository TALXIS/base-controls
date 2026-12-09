import { useEffect, useState } from "react";
import type { IUiCommandGroup } from "@ui/slots";
import { useEventEmitter } from "@core/hooks/useEventEmitter";
import { IColumnHeaderEvents } from "../root/ColumnHeader";
import { useGridColumnHeader } from "../root/context";
import { IHeaderMenuComponents } from "../../../ui/column-header/menu";
import { GridUi } from "../../../ui";

export interface IHeaderMenuProps {
    components?: Partial<IHeaderMenuComponents>;
}

/** What a column header opens over the grid: everything the modules offer for its column. */
export const HeaderMenu = (props: IHeaderMenuProps) => {
    const header = useGridColumnHeader();
    //worked out when the menu opens, not for every header the grid draws
    const [groups, setGroups] = useState<IUiCommandGroup[]>();

    useEventEmitter<IColumnHeaderEvents>(header.events, 'onMenuVisibilityChanged', isOpen => {
        setGroups(isOpen ? header.getMenuSections() : undefined);
    });

    //AG Grid keeps the focus on the element it draws the header in
    useEffect(() => {
        const element = header.getElement();
        const onKeyDown = (event: KeyboardEvent) => {
            //keys pressed in descendants such as the button bubble up to that element
            if (event.key !== 'Enter' || event.target !== element) {
                return;
            }
            event.preventDefault();
            header.openMenu();
        };
        element?.addEventListener('keydown', onKeyDown);
        return () => element?.removeEventListener('keydown', onKeyDown);
    }, [header]);

    //the menu belongs to the whole element AG Grid draws the header in
    return <GridUi.ColumnHeader.Menu groups={groups} anchor={header.getElement()} onDismiss={() => header.closeMenu()} components={props.components} />;
};
