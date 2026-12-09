import { useMemo } from "react";
import { LikeWarningComponents, ILikeWarningComponents } from "./components";
import { getLikeWarningStyles } from "./styles";
import { WarningIcon } from "./icon";
import { WarningText } from "./text";

export interface ILikeWarningProps {
    text: string;
    components?: Partial<ILikeWarningComponents>;
}

const LikeWarningRoot = (props: ILikeWarningProps) => {
    const styles = useMemo(() => getLikeWarningStyles(), []);
    const components = { ...LikeWarningComponents, ...props.components };
    return components.onRender({
        className: styles.likeWarning,
        children: <>
            {components.onRenderIcon({ className: styles.icon })}
            {components.onRenderText({ className: styles.text, text: props.text })}
        </>,
    });
};

/** Shown while the query starts with a wildcard. */
export const LikeWarning = Object.assign(LikeWarningRoot, {
    /** The warning icon. */
    Icon: WarningIcon,
    /** The warning text. */
    Text: WarningText,
});
