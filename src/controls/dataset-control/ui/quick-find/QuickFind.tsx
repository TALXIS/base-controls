import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { css } from "@fluentui/react";
import { IColumn } from "@talxis/client-libraries";
import { useCompact } from "@ui";
import { IQuickFindComponents, IQuickFindLabels, QuickFindComponents } from "./components";
import { FindCallout } from "./callout";
import { CompactButton } from "./compact-button";
import { useDatasetControlHeader } from "../header/context";
import { getQuickFindStyles } from "./styles";
import { FindBox } from "./box";
import { TextField } from "./text-field";

/** Props for the quick find, as plain UI. */
export interface IQuickFindProps {
    /** The query in the field. */
    value: string;
    /** Shown while the field is empty. */
    placeholder: string;
    /** The columns a search matches on; the field is disabled without any. */
    columns: IColumn[];
    /** Whether the query starts with a wildcard, which the callout warns about. */
    isLikeQuery: boolean;
    /** Disables the field. */
    disabled?: boolean;
    /** The callout's strings. */
    labels: IQuickFindLabels;
    /** Called with what the user typed. */
    onChange: (value: string) => void;
    /** Called on Enter and by the search button. */
    onSearch: () => void;
    /** Called by the clear button. */
    onClear: () => void;
    /** Replacements for its slots. */
    components?: Partial<IQuickFindComponents>;
}

const QuickFindRoot = (props: IQuickFindProps) => {
    const components = { ...QuickFindComponents, ...props.components };
    const rootRef = useRef<HTMLDivElement>(null);
    const [isCalloutVisible, setIsCalloutVisible] = useState(false);
    const isCompact = useCompact();
    const [isExpanded, setIsExpanded] = useState(false);
    const header = useDatasetControlHeader();
    const isTakingOver = isCompact && isExpanded;
    const styles = useMemo(() => getQuickFindStyles(isTakingOver), [isTakingOver]);

    useEffect(() => {
        if (!isCompact) {
            setIsExpanded(false);
        }
    }, [isCompact]);

    useLayoutEffect(() => {
        if (!isTakingOver || !header) {
            return;
        }
        header.showOnly();
        return () => header.showAll();
    }, [isTakingOver, header]);

    const search = () => {
        setIsCalloutVisible(false);
        props.onSearch();
    };

    const clear = () => {
        setIsCalloutVisible(false);
        props.onClear();
    };

    if (isCompact && !isExpanded) {
        return components.onRender({
            className: styles.compactQuickFind,
            children: <CompactButton
                text={props.placeholder}
                hasValue={!!props.value}
                disabled={props.disabled || props.columns.length === 0}
                onClick={() => setIsExpanded(true)}
                components={components.compact} />,
        });
    }


    return components.onRender({
        className: styles.datasetControlQuickFind,
        rootRef,
        //focus moving to the field's own buttons keeps it expanded
        onFocusLeave: isExpanded ? () => setIsExpanded(false) : undefined,
        children: <>
            {components.onRenderTextField({
                className: css(isTakingOver && styles.expandedField),
                text: props.value,
                placeholder: props.placeholder,
                disabled: !!props.disabled || props.columns.length === 0,
                autoFocus: isExpanded,
                onTextChange: props.onChange,
                onSearch: search,
                onClear: props.value ? clear : undefined,
                onClick: () => setIsCalloutVisible(true),
                onBlur: () => setIsCalloutVisible(false),
            })}
            {isCalloutVisible && (props.columns.length > 0 || props.isLikeQuery) && <FindCallout
                anchor={rootRef}
                columns={props.columns}
                isLikeQuery={props.isLikeQuery}
                labels={props.labels}
                onDismiss={() => setIsCalloutVisible(false)}
                components={components.callout} />}
        </>,
    });
};

/** A search field, and a callout explaining how it matches while the field is focused; a search button while compact. */
export const QuickFind = Object.assign(QuickFindRoot, {
    /** The box around the field. */
    Box: FindBox,
    /** The search field. */
    TextField,
    /** The callout that explains how the search matches. */
    Callout: FindCallout,
    /** The search button drawn while the quick find is compact. */
    CompactButton,
});
