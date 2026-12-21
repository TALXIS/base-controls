import { useMemo } from "react";
import { Persona, PersonaSize } from "@fluentui/react";
import { TooltipHost } from "@ui";
import { IPillProps, PillRoot } from "../PillRoot";
import { getReferenceDataValue } from "../../../getReferenceDataValue";
import { getPillPersonStyles } from "./styles";

/** Props for {@link PillPerson}. */
export interface IPillPersonProps extends IPillProps {
    /** The record field holding the person's picture, `imageurl` by default. */
    imageUrlPropertyName?: string;
}

/** A person drawn as their avatar, named in its tooltip. */
export const PillPerson = (props: IPillPersonProps) => {
    const { imageUrlPropertyName = 'imageurl', ...pillProps } = props;
    const styles = useMemo(() => getPillPersonStyles(), []);
    return <PillRoot {...pillProps} className={styles.pill} components={{
        onRenderLabel: () => <TooltipHost content={props.reference.name}>
            <Persona text={props.reference.name} imageUrl={getReferenceDataValue(props.reference, imageUrlPropertyName)} size={PersonaSize.size24} imageShouldFadeIn={false} hidePersonaDetails className={styles.persona} />
        </TooltipHost>,
        ...props.components,
    }} />;
};
