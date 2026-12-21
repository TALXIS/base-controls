import { IExpandCollapseComponents } from "../../ui/expand-collapse";
import { IHeaderRootComponents } from "../../../../adapters/column-header/root/HeaderRoot";

/** The replaceable pieces of the expansion column's header, by the part they belong to. */
export interface IExpansionHeaderComponents extends IHeaderRootComponents {
    expandCollapse?: Partial<IExpandCollapseComponents>;
}
