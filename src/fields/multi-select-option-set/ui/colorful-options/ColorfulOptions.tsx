import { useMemo } from "react";
import { getColorfulOptionsStyles } from "./styles";
import { IPcfContext, IMultiSelectOptionSetProperty } from "@pcf/interfaces";

import { Field } from "@ui";

interface IColorfulOptionsProps {
    value: IMultiSelectOptionSetProperty;
    context: IPcfContext;
}

export const ColorfulOptions = (props: IColorfulOptionsProps) => {
    const styles = useMemo(() => getColorfulOptionsStyles(), []);
    const { value } = props;
    const options = value.attributes.Options;

    return (
        <div className={styles.root}>
            {value.raw?.map((selected, index) => {
                const option = options.find(option => option.Value == selected);
                return <Field.OptionSet
                    key={index}
                    label={option?.Label}
                    color={option?.Color} />;
            })}
        </div>
    );
}
