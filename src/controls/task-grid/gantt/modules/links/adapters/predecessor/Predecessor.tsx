import type { IFieldValueComponents } from "@ui";
import { Task } from "../task";

export interface IPredecessorProps {
    /** Defaults to `Previous`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

/** The name of the dependency's predecessor. */
export const Predecessor = (props: IPredecessorProps) => {
    return <Task end="predecessor" iconName={props.iconName ?? 'Previous'} components={props.components} />;
};
