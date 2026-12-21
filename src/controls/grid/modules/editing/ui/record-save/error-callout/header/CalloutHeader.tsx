import { useMemo } from "react";
import { useAppTheme } from "@theme";
import { ICalloutHeaderComponents, CalloutHeaderComponents } from "./components";
import { getCalloutHeaderStyles } from "./styles";
import { HeaderIcon } from "./icon";
import { HeaderTitle } from "./title";

export interface ICalloutHeaderProps {
    title: string;
    components?: Partial<ICalloutHeaderComponents>;
}

const CalloutHeaderRoot = (props: ICalloutHeaderProps) => {
    const theme = useAppTheme();
    const styles = useMemo(() => getCalloutHeaderStyles(theme), [theme]);
    const components = { ...CalloutHeaderComponents, ...props.components };
    return components.onRender({
        className: styles.header,
        children: <>
            {components.onRenderIcon({ className: styles.icon })}
            {components.onRenderTitle({ className: styles.title, text: props.title })}
        </>,
    });
};

/** The error callout's icon and title. */
export const CalloutHeader = Object.assign(CalloutHeaderRoot, {
    /** The error icon. */
    Icon: HeaderIcon,
    /** The title. */
    Title: HeaderTitle,
});
