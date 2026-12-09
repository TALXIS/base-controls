import type { IFieldValueComponents } from "@ui";
import { Task } from "../task";

export interface ISuccessorProps {
    /** Defaults to `Next`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

/** The name of the dependency's successor. */
export const Successor = (props: ISuccessorProps) => {
    return <Task end="successor" iconName={props.iconName ?? 'Next'} components={props.components} />;
};
