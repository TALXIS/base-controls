import { IPillProps, PillRoot } from "../PillRoot";
import { getReferenceDataValue } from "../../../getReferenceDataValue";

/** Props for {@link PillColorful}. */
export interface IPillColorfulProps extends IPillProps {
    /** The record field holding the pill's colour, `color` by default. */
    colorPropertyName?: string;
}

/** A record drawn as a tag tinted with its own colour. */
export const PillColorful = (props: IPillColorfulProps) => {
    const { colorPropertyName = 'color', ...pillProps } = props;
    return <PillRoot {...pillProps} color={getReferenceDataValue(props.reference, colorPropertyName)} />;
};
