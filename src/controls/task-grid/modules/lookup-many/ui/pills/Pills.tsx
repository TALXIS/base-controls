import { Fragment, useMemo, useRef, useState } from "react";
import { useResizeEffect } from "@ui";
import { IPillsComponents, PillsComponents } from "./components";
import { getPillsStyles, LOOKUP_MANY_PILLS_GAP, LOOKUP_MANY_PILLS_PADDING } from "./styles";
import { PillsOverflow } from "./overflow";

/** Props for {@link Pills}. */
export interface IPillsProps {
    value: ComponentFramework.EntityReference[];
    /** Opens a pill's record, plain text without it. */
    onOpen?: (reference: ComponentFramework.EntityReference) => void;
    components?: Partial<IPillsComponents>;
}

const PillsRoot = (props: IPillsProps) => {
    const { value, onOpen } = props;
    const components = { ...PillsComponents, ...props.components };
    const styles = useMemo(() => getPillsStyles(), []);
    const rootRef = useRef<HTMLDivElement>(null);
    const measurerRef = useRef<HTMLDivElement>(null);
    const [visibleCount, setVisibleCount] = useState(value.length);

    useResizeEffect(rootRef, () => {
        const root = rootRef.current;
        const measurer = measurerRef.current;
        if (!root || !measurer) {
            return;
        }
        const widths = [...measurer.children].map(child => child.getBoundingClientRect().width + LOOKUP_MANY_PILLS_GAP);
        const overflowWidth = widths.pop() ?? 0;
        const availableWidth = root.clientWidth - 2 * LOOKUP_MANY_PILLS_PADDING;
        let usedWidth = 0;
        let count = 0;
        for (const [index, width] of widths.entries()) {
            const overflowRoom = index < widths.length - 1 ? overflowWidth : 0;
            if (usedWidth + width + overflowRoom > availableWidth + LOOKUP_MANY_PILLS_GAP) {
                break;
            }
            usedWidth += width;
            count++;
        }
        setVisibleCount(Math.min(value.length, Math.max(1, count)));
    });

    const visible = value.slice(0, visibleCount);
    const hidden = value.slice(visibleCount);

    return components.onRender({
        className: styles.root,
        rootRef,
        children: <>
            {visible.map(reference => <Fragment key={reference.id.guid}>{components.onRenderPill({ reference, onOpen })}</Fragment>)}
            {hidden.length > 0 && components.onRenderOverflow({
                className: styles.overflow,
                count: hidden.length,
                list: components.onRenderOverflowList({
                    className: styles.overflowList,
                    children: hidden.map(reference => <Fragment key={reference.id.guid}>{components.onRenderPill({ reference, onOpen })}</Fragment>),
                }),
            })}
            {/* sized like what is drawn, to count what fits */}
            <div ref={measurerRef} className={styles.measurer} aria-hidden>
                {value.map(reference => <Fragment key={reference.id.guid}>{components.onRenderPill({ reference })}</Fragment>)}
                {components.onRenderOverflow({ className: styles.overflow, count: value.length })}
            </div>
        </>,
    });
};

/** A lookup-many value on one line, the records that do not fit counted in a hoverable `+N`. */
export const Pills = Object.assign(PillsRoot, {
    /** A `+N` tag that lists the records it stands for when pointed at. */
    Overflow: PillsOverflow,
});
