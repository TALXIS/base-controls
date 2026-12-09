import { Tabs } from "./tabs";
import { Tab } from "./tab";
import { Section } from "./section";
import { Column } from "./column";
import { Cell } from "./cell";
import { ControlError } from "./control/error";
import { CommandBar } from "./ribbon/command-bar";
import { Skeleton } from "./skeleton";

export type { TabLikeChild } from "./tabs";

export const FormUi = {
    /** The tab strip, with the `Pivot` its slot draws. */
    Tabs,
    /** One tab's content. */
    Tab,
    /** A titled group of columns. */
    Section,
    /** A column of cells. */
    Column,
    /** One field with its label. */
    Cell,
    /** The pieces `Form.Control`'s slots draw. */
    Control: {
        /** The validation error below the control. */
        Error: ControlError,
    },
    /** The pieces `Form.Ribbon`'s slot draws. */
    Ribbon: {
        /** The save button and the unsaved changes warning. */
        CommandBar,
    },
    /** The placeholder shown while the form loads. */
    Skeleton,
};

/** The form's parts as plain UI, with no record behind them. */
export type IFormUi = typeof FormUi;
