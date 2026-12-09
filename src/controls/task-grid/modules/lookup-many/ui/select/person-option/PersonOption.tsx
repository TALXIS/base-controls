import { useMemo } from "react";
import { Persona, PersonaSize } from "@fluentui/react";
import type { ISelectOptionRenderProps } from "..";
import { getReferenceDataValue } from "../../../getReferenceDataValue";
import { getPersonOptionStyles } from "./styles";

/** Props for {@link PersonOption}. */
export interface IPersonOptionProps extends ISelectOptionRenderProps {
    /** The record field holding the person's picture, `imageurl` by default. */
    imageUrlPropertyName?: string;
}

/** A person offered with their avatar. */
export const PersonOption = (props: IPersonOptionProps) => {
    const styles = useMemo(() => getPersonOptionStyles(), []);
    return <Persona className={styles.persona} text={props.text} imageUrl={getReferenceDataValue(props.reference, props.imageUrlPropertyName ?? 'imageurl')} size={PersonaSize.size24} />;
};
