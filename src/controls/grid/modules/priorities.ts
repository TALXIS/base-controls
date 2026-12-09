import { HOOK_PRIORITY } from "@core";

const { module } = HOOK_PRIORITY;

/** Where each module's hooks run: before a consumer's. */
export const GRID_MODULE_PRIORITY = {
    rowModel: module + 10,
    //its save column is first; with row selection it draws the save status in the checkbox column
    editing: module + 15,
    //its checkbox column is the first column
    rowSelection: module + 20,
    editingSelectionColumn: module + 21,
    cellSelection: module + 30,
    sorting: module + 40,
    filtering: module + 50,
    grouping: module + 60,
    aggregation: module + 70,
    clipboard: module + 80,
    //wraps every column the modules made
    rowSelectionGate: module + 90,
} as const;
