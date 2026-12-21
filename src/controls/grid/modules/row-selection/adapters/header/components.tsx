import { IHeaderCheckboxComponents } from "../../ui/header-checkbox";
import { IHeaderRootComponents } from "../../../../adapters/column-header/root/HeaderRoot";

/** The replaceable pieces of the checkbox column's header, by the part they belong to. */
export interface IHeaderComponents extends IHeaderRootComponents {
    headerCheckbox?: Partial<IHeaderCheckboxComponents>;
}
