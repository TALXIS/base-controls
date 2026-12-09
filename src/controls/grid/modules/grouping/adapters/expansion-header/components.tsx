import { IExpandCollapseComponents } from "../../ui/expand-collapse";

/** The replaceable pieces of the expansion column's header, by the part they belong to. */
export interface IExpansionHeaderComponents {
    expandCollapse?: Partial<IExpandCollapseComponents>;
}
