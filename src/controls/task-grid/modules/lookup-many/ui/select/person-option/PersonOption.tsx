import { useMemo } from "react";
import { Persona, PersonaSize } from "@fluentui/react";
import type { ILookupManyUiSelectOptionRenderProps } from "../lookup-many-select";
import { getReferenceDataValue } from "../lookup-many-pill/getReferenceDataValue";
import { getLookupManyUiPersonOptionStyles } from "./styles";

/** Props for {@link LookupManyUiPersonOption}. */
export interface ILookupManyUiPersonOptionProps extends ILookupManyUiSelectOptionRenderProps {
    /** The record field holding the person's picture, `imageurl` by default. */
    imageUrlPropertyName?: string;
}

/** A person offered with their avatar. */
export const LookupManyUiPersonOption = (props: ILookupManyUiPersonOptionProps) => {
    const styles = useMemo(() => getLookupManyUiPersonOptionStyles(), []);
    return <Persona className={styles.persona} text={props.text} imageUrl={getReferenceDataValue(props.reference, props.imageUrlPropertyName ?? 'imageurl')} size={PersonaSize.size24} />;
};
