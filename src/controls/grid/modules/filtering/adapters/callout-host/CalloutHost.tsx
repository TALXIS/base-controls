import { useState } from "react";
import { useEventEmitter } from "@core";
import { useGridService } from "../../../../useGridService";
import { useGridModule } from "../../../../useGridModule";
import { IFilteringEvents } from "../../Filtering";
import { Callout } from "../callout/Callout";

/** Shows the filter callout for whichever column this module says has one open. */
export const CalloutHost = () => {
    const filtering = useGridModule('filtering');
    const provider = useGridService('provider');
    const [openColumnName, setOpenColumnName] = useState(filtering.getOpenColumnName());

    //both events re-read what the module says is open
    useEventEmitter<IFilteringEvents>(filtering.events, ['onFilterOpened', 'onFilterClosed'], (() => setOpenColumnName(filtering.getOpenColumnName())) as IFilteringEvents['onFilterOpened']);

    const column = openColumnName ? provider.getColumnsMap()[openColumnName] : undefined;
    if (!column) {
        return null;
    }
    //keyed by column so switching columns drops the previous draft
    return <Callout
        key={column.name}
        column={column}
        target={filtering.getOpenTarget()}
        onDismiss={() => filtering.closeFilter()}
        components={filtering.components.filterCallout} />;
};
