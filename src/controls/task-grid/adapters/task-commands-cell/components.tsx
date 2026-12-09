import type { ComponentProps } from "react";
import type { Grid } from "@controls/grid";

/** The replaceable pieces of a task's row commands cell, by the part they belong to. */
export type ITaskCommandsCellComponents = NonNullable<ComponentProps<typeof Grid.Cell.EmptyRenderer>['components']>;
