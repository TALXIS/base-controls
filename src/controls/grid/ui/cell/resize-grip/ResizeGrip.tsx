import React, { useEffect, useMemo, useRef } from "react";
import { css } from "@fluentui/react";
import { useLatest } from "@core";
import { ResizeGripComponents, IResizeGripComponents } from "./components";
import { getResizeGripStyles } from "./styles";
import { GripBox } from "./box";
import { GripHandle } from "./grip";

export interface IResizeGripProps {
    /** The row's height a drag starts from. */
    height?: number;
    /** The height the drag has reached, as it reaches it. */
    onResize: (height: number) => void;
    /** Put on the container, alongside its own class. */
    className?: string;
    children?: React.ReactNode;
    components?: Partial<IResizeGripComponents>;
}

//a row dragged to nothing takes its own grip off the screen with it
const MIN_HEIGHT = 20;

const ResizeGripRoot = (props: IResizeGripProps) => {
    const { children } = props;
    const propsRef = useLatest(props);
    const rootRef = useRef<HTMLDivElement>(null);
    const gripRef = useRef<HTMLDivElement>(null);
    const components = { ...ResizeGripComponents, ...props.components };
    const styles = useMemo(() => getResizeGripStyles(), []);

    const onPointerDown = (event: PointerEvent) => {
        //the same press reads as a cell range or a row drag to the grid
        event.preventDefault();
        event.stopPropagation();
        const grip = event.currentTarget as HTMLDivElement;
        const startY = event.clientY;
        const startHeight = propsRef.current.height ?? rootRef.current!.offsetHeight;

        const onPointerMove = (moveEvent: PointerEvent) => {
            propsRef.current.onResize(Math.max(startHeight + moveEvent.clientY - startY, MIN_HEIGHT));
        };
        const onPointerUp = () => {
            grip.removeEventListener('pointermove', onPointerMove);
            grip.removeEventListener('pointerup', onPointerUp);
            grip.removeEventListener('pointercancel', onPointerUp);
        };
        //captured so a drag that leaves the cell keeps resizing
        grip.setPointerCapture(event.pointerId);
        grip.addEventListener('pointermove', onPointerMove);
        grip.addEventListener('pointerup', onPointerUp);
        grip.addEventListener('pointercancel', onPointerUp);
    };

    //React would hear the press after the row AG Grid drags by
    useEffect(() => {
        gripRef.current?.addEventListener('pointerdown', onPointerDown);
    }, []);

    return components.onRender({
        className: css(styles.gripRoot, props.className),
        rootRef,
        children: <>
            {children}
            {components.onRenderGrip({ className: styles.grip, gripRef })}
        </>,
    });
};

/** What a row is dragged taller by: wrap it around what a cell draws. */
export const ResizeGrip = Object.assign(ResizeGripRoot, {
    /** The box measured as the drag starts. */
    Box: GripBox,
    /** The element the drag starts from. */
    Grip: GripHandle,
});
