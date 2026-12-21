import React from 'react';
import { DatasetControl, IDatasetControlViewParameters } from '@controls/dataset-control';

export interface IPcfDatasetFooterProps {
    /** The open view's parameters, with the defaults applied. */
    parameters: IDatasetControlViewParameters;
}

/** The footer the view's parameters turn on: page size switcher, record count, pagination. */
export const PcfDatasetFooter = (props: IPcfDatasetFooterProps) => {
    const { parameters } = props;
    const isStartShown = parameters.enablePageSizeSwitcher || parameters.enableRecordCount;
    if (!isStartShown && !parameters.enablePagination) {
        return null;
    }
    return <DatasetControl.Footer>
        {isStartShown && <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher enablePageSizeChange={!!parameters.enablePageSizeSwitcher} enableRecordCount={!!parameters.enableRecordCount} />
        </DatasetControl.Footer.Start>}
        {parameters.enablePagination && <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>}
    </DatasetControl.Footer>;
};
