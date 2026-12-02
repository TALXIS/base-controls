import { useMemo } from "react";
import { useTheme } from "@theme";
import { ErrorStateIllustrationComponents, IErrorStateIllustrationComponents } from "./components";
import { getErrorStateIllustrationStyles } from "./styles";

export interface IErrorStateIllustrationProps {
    components?: Partial<IErrorStateIllustrationComponents>;
}

/** A window with an error badge, drawn in the theme's colors. */
export const ErrorStateIllustration = (props: IErrorStateIllustrationProps) => {
    const components = { ...ErrorStateIllustrationComponents, ...props.components };
    const theme = useTheme();
    const styles = useMemo(() => getErrorStateIllustrationStyles(theme), [theme]);

    return components.onRender({
        className: styles.illustration,
        viewBox: '0 0 64 50',
        fill: 'none',
        strokeWidth: 1.5,
        strokeLinecap: 'round',
        'aria-hidden': true,
        children: <>
            <rect className={styles.frame} x="6" y="4" width="44" height="34" vectorEffect="non-scaling-stroke" />
            <path className={styles.frame} d="M6 12h44" vectorEffect="non-scaling-stroke" />
            <path className={styles.lines} d="M14 20h20M14 26h14" vectorEffect="non-scaling-stroke" />
            <circle className={styles.badge} cx="50" cy="38" r="10" vectorEffect="non-scaling-stroke" />
            <path className={styles.cross} d="M46.5 34.5l7 7M53.5 34.5l-7 7" vectorEffect="non-scaling-stroke" />
        </>,
    });
};
