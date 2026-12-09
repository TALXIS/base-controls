import { useMemo } from "react";
import { useAppTheme } from "@theme";
import { IRecordSaveUiErrorCalloutHeaderComponents, RecordSaveUiErrorCalloutHeaderComponents } from "./components";
import { getRecordSaveUiErrorCalloutHeaderStyles } from "./styles";

export interface IRecordSaveUiErrorCalloutHeaderProps {
    title: string;
    components?: Partial<IRecordSaveUiErrorCalloutHeaderComponents>;
}

/** The error callout's icon and title. */
export const RecordSaveUiErrorCalloutHeader = (props: IRecordSaveUiErrorCalloutHeaderProps) => {
    const theme = useAppTheme();
    const styles = useMemo(() => getRecordSaveUiErrorCalloutHeaderStyles(theme), [theme]);
    const components = { ...RecordSaveUiErrorCalloutHeaderComponents, ...props.components };
    return components.onRender({
        className: styles.header,
        children: <>
            {components.onRenderIcon({ className: styles.icon })}
            {components.onRenderTitle({ className: styles.title, text: props.title })}
        </>,
    });
};
