import type { IMenuButtonComponents } from "./menu-button";
import type { IRecordCountComponents } from "./record-count";

/** The replaceable pieces of the page size switcher. */
export interface IPageSizeSwitcherComponents {
    /** The slots of the button drawn while the page size can be changed. */
    menuButton?: Partial<IMenuButtonComponents>;
    /** The slots of the text drawn while it cannot. */
    recordCount?: Partial<IRecordCountComponents>;
}
