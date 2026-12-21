import { useMemo } from "react";
import { useTheme } from "@theme";
import { StateIllustrationComponents, IStateIllustrationComponents } from "./components";
import { getStateIllustrationStyles } from "./styles";
import { IllustrationIcon } from "./icon";

export interface IStateIllustrationProps {
    components?: Partial<IStateIllustrationComponents>;
}

const StateIllustrationRoot = (props: IStateIllustrationProps) => {
    const components = { ...StateIllustrationComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getStateIllustrationStyles(theme), [theme]);

    return components.onRender({ className: styles.illustration });
};

/** An unplugged plug, drawn in the theme's colors. */
export const StateIllustration = Object.assign(StateIllustrationRoot, {
    Icon: IllustrationIcon,
});
