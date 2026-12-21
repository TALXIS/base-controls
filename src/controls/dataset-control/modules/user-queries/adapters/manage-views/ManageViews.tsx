import { useMemo } from "react";
import type { IDatasetControlStore } from "../../../../runtime/DatasetControlStore";
import { ClientSideGrid } from "@controls/grid/client-side-grid/ClientSideGrid";
import { createEditingModule } from "@controls/grid/modules/editing/createEditingModule";
import { createFilteringModule } from "@controls/grid/modules/filtering/createFilteringModule";
import { createRowSelectionModule } from "@controls/grid/modules/row-selection/createRowSelectionModule";
import { createSortingModule } from "@controls/grid/modules/sorting/createSortingModule";
import type { IGridComponents } from "@controls/grid/components";
import type { IRibbonComponents } from "@controls/ribbon";
import type { IBodyComponents } from "../../../../ui/body";
import type { IFooterComponents } from "../../../../ui/footer";
import type { IHeaderComponents } from "../../../../ui/header";
import type { IPaginationComponents } from "../../../../ui/pagination";
import type { IQuickFindComponents } from "../../../../ui/quick-find";
import { DatasetControlRoot, IDatasetControlComponents } from "../../../../DatasetControl";
import { Body } from "../../../../adapters/body";
import { Footer } from "../../../../adapters/footer";
import { FooterEnd } from "../../../../adapters/footer/end";
import { Header } from "../../../../adapters/header";
import { HeaderStart } from "../../../../adapters/header/start";
import { HeaderEnd } from "../../../../adapters/header/end";
import { QuickFindAdapter } from "../../../../adapters/quick-find/QuickFindAdapter";
import { PaginationAdapter } from "../../../../adapters/pagination/PaginationAdapter";
import { useDatasetControlModule } from "../../../../adapters/root/useDatasetControlModule";
import { ManageViewsRibbon } from "../manage-views-ribbon";
import { getManageViewsStyles } from "./styles";

/** Replacements for what the Manage views panel draws. */
export interface IManageViewsComponents {
    /** The control the views are listed in, and its parts by name. */
    datasetControl?: IDatasetControlComponents & {
        header?: Partial<IHeaderComponents>;
        body?: Partial<IBodyComponents>;
        footer?: Partial<IFooterComponents>;
        ribbon?: IRibbonComponents;
        quickFind?: Partial<IQuickFindComponents>;
        pagination?: Partial<IPaginationComponents>;
    };
    /** The grid of the views. */
    grid?: IGridComponents;
}

export interface IManageViewsProps {
    components?: IManageViewsComponents;
}

/** The user's views as an editable, sortable and filterable DatasetControl. */
export const ManageViews = (props: IManageViewsProps) => {
    //the control the panel is opened from, not the one it draws
    const userQueries = useDatasetControlModule('userQueries');
    const styles = useMemo(() => getManageViewsStyles(), []);
    const modules = useMemo(() => [
        createEditingModule(),
        createRowSelectionModule({ mode: 'multiple' }),
        createSortingModule(),
        createFilteringModule(),
    ], []);

    const { header, body, footer, ribbon, quickFind, pagination, ...datasetControl } = props.components?.datasetControl ?? {};

    const onLoad = async (): Promise<IDatasetControlStore> => ({ provider: userQueries.getManageProvider() });

    return <DatasetControlRoot onLoad={onLoad} destroyProviderOnUnmount={false} height='100%' className={styles.datasetControl} components={datasetControl}>
        <Header className={styles.header} components={header}>
            <HeaderStart>
                <ManageViewsRibbon userQueries={userQueries} components={ribbon} />
            </HeaderStart>
            <HeaderEnd>
                <QuickFindAdapter components={quickFind} />
            </HeaderEnd>
        </Header>
        <Body components={body}>
            <ClientSideGrid modules={modules} components={props.components?.grid} />
        </Body>
        <Footer components={footer}>
            <FooterEnd>
                <PaginationAdapter components={pagination} />
            </FooterEnd>
        </Footer>
    </DatasetControlRoot>;
};
