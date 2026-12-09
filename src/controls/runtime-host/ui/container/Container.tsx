import { useMemo } from "react";
import { getClassNames } from "@core";
import { IContainerComponents, ContainerComponents } from "./components";
import { getContainerStyles } from "./styles";

export interface IContainerProps {
    children?: React.ReactNode;
    className?: string;
    components?: Partial<IContainerComponents>;
}

/** The box a runtime is drawn in, which its loading overlay covers. */
export const Container = (props: IContainerProps) => {
    const components = { ...ContainerComponents, ...props.components };
    const styles = useMemo(() => getContainerStyles(), []);
    return components.onRender({ className: getClassNames([styles.runtime, props.className]), children: props.children });
};
