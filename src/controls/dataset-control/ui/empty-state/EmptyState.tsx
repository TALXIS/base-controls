import { useMemo } from 'react';
import { getClassNames } from "@core";
import { EmptyStateComponents, IEmptyStateComponents } from './components';
import { getEmptyStateStyles } from './styles';
import { StateIcon } from "./icon";
import { StateText } from "./text";

/** Props for the empty state, as plain UI. */
export interface IEmptyStateProps {
    /** What is said about there being nothing to show. */
    message: string;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IEmptyStateComponents>;
}

const EmptyStateRoot = (props: IEmptyStateProps) => {
    const components = { ...EmptyStateComponents, ...props.components };
    const styles = useMemo(() => getEmptyStateStyles(), []);

    return components.onRender({
        className: getClassNames([styles.datasetControlEmptyState, props.className]),
        children: <>
            {components.onRenderIcon({ className: styles.icon })}
            {components.onRenderText({ className: styles.text, text: props.message })}
        </>,
    });
};

/** An icon with a message saying there are no records to show. */
export const EmptyState = Object.assign(EmptyStateRoot, {
    /** The icon above the message. */
    Icon: StateIcon,
    /** The message. */
    Text: StateText,
});
