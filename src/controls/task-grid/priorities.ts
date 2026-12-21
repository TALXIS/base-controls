import { HOOK_PRIORITY } from "@core";

const { extension } = HOOK_PRIORITY;

/** Where the task grid's hooks run: after every grid module's, before a consumer's. */
export const TASK_GRID_PRIORITY = {
    //its ribbon commands come ahead of the other task commands
    runtime: extension,
    tree: extension + 10,
    splitSync: extension + 11,
    columns: extension + 30,
    templates: extension + 40,
    gantt: extension + 50,
    //after filtering made its menu section
    lookupManyMenu: extension + 60,
} as const;
