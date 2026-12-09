import { IHeaderCheckboxComponents } from "../../ui/header-checkbox";

/** The replaceable pieces of the checkbox column's header, by the part they belong to. */
export interface IHeaderComponents {
    headerCheckbox?: Partial<IHeaderCheckboxComponents>;
}
