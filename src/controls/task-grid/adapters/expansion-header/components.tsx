import type { ComponentProps } from "react";
import type { Grid } from "@controls/grid";

/** The replaceable pieces of the expand and collapse all header, by the part they belong to. */
export interface IExpansionHeaderComponents {
    expandCollapse?: ComponentProps<typeof Grid.Grouping.Ui.ExpandCollapse>['components'];
}
