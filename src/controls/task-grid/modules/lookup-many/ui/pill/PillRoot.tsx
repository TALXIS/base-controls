import { useTheme } from "@theme";
import { useMemo } from "react";
import { Icon, Link } from "@fluentui/react";
import { IFieldOptionSetComponents, Field } from "@ui";
import { getClassNames } from "@core";
import { getPillStyles } from "./styles";

/** Props for {@link PillRoot}. */
export interface IPillProps {
    reference: ComponentFramework.EntityReference;
    /** Opens the record, plain text without it. */
    onOpen?: (reference: ComponentFramework.EntityReference) => void;
    /** Removes the record, no remove button without it. */
    onRemove?: (reference: ComponentFramework.EntityReference) => void;
    /** The remove button's accessible name. */
    removeText?: string;
    /** The colour it is tinted with, the theme's neutral one by default. */
    color?: string;
    className?: string;
    /** The pieces of the option tag it is drawn as. */
    components?: Partial<IFieldOptionSetComponents>;
}

export const PillRoot = (props: IPillProps) => {
    const { reference, onOpen, onRemove } = props;
    const theme = useTheme();
    const color = props.color || theme.palette.neutralSecondary;
    const styles = useMemo(() => getPillStyles(theme, color), [theme, color]);
    const components: IFieldOptionSetComponents = { onRender: tagProps => <Field.OptionSet.Tag {...tagProps} />, onRenderLabel: labelProps => <span {...labelProps} />, ...props.components };

    //a picker takes the mouse down for itself
    const onOpenClick = (event: React.MouseEvent) => {
        event.preventDefault();
        onOpen?.(reference);
    };

    const onRenderLabel: IFieldOptionSetComponents['onRenderLabel'] = labelProps => onOpen
        ? <Link className={styles.link} onMouseDown={event => event.stopPropagation()} onClick={onOpenClick}>{components.onRenderLabel(labelProps)}</Link>
        : components.onRenderLabel(labelProps);

    const onRenderContainer: IFieldOptionSetComponents['onRender'] = containerProps => components.onRender({
        ...containerProps,
        children: <>
            {containerProps.children}
            {onRemove && <span role="button" aria-label={props.removeText} className={styles.remove} onMouseDown={event => event.stopPropagation()} onClick={() => onRemove(reference)}>
                <Icon iconName="Cancel" className={styles.removeIcon} />
            </span>}
        </>,
    });

    return <Field.OptionSet label={reference.name} color={color} className={getClassNames([styles.pill, props.className])} components={{ ...components, onRenderLabel, onRender: onRenderContainer }} />;
};
