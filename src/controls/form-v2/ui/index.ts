import { Tabs } from "./tabs";
import { Tab } from "./tab";
import { Section } from "./section";
import { Column } from "./column";
import { Cell } from "./cell";
import { Skeleton } from "./skeleton";

export type { ILayoutBreakpoints as IFormV2UiLayoutBreakpoints } from "../layout";

export const FormV2Ui = {
    /** The strip of tab headers, with the `Pivot` its slot draws. */
    Tabs,
    /** One tab's content, with the `Box` its slot draws. */
    Tab,
    /** A section's box: a card that can be hidden. */
    Section,
    /** A column of sections. */
    Column,
    /** One field with its label, with the pieces its slots draw. */
    Cell,
    /** The placeholder shown while the form loads, with the `Shimmer` its slot draws. */
    Skeleton,
};

/** The form's parts as plain UI, with no form behind them. */
export type IFormV2Ui = typeof FormV2Ui;
