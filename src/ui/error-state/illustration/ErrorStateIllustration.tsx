import { useMemo } from "react";
import { useTheme } from "@theme";
import { ErrorStateIllustrationComponents, IErrorStateIllustrationComponents } from "./components";
import { getErrorStateIllustrationStyles } from "./styles";

export interface IErrorStateIllustrationProps {
    components?: Partial<IErrorStateIllustrationComponents>;
}

/** An unplugged plug, drawn in the theme's colors. */
export const ErrorStateIllustration = (props: IErrorStateIllustrationProps) => {
    const components = { ...ErrorStateIllustrationComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getErrorStateIllustrationStyles(theme), [theme]);

    return components.onRender({
        className: styles.illustration,
        iconName: 'PlugDisconnected',
        'aria-hidden': true,
    });
};
