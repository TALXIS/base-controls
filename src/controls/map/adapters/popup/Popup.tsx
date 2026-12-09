import { IPopupComponents } from "./components";
import { PopupRenderer } from "./renderer";
import { useMapRecord } from "../root/context";
import { PopupHeader } from "./header";
import { FieldList } from "./field-list";
import { PopupField } from "./field";

/** Props for `Map.Popup`. */
export interface IPopupProps {
    components?: IPopupComponents;
}

const PopupRoot = (props: IPopupProps) => {
    const { onRender, ...components } = props.components ?? {};
    const record = useMapRecord();
    return onRender ? onRender({ record }) : <PopupRenderer components={components} />;
};

/** What a pin's popup shows: `onRender`'s content, or the default popup. */
export const Popup = Object.assign(PopupRoot, {
    /** The default popup, built from the parts below. */
    Renderer: PopupRenderer,
    /** The record's name, with its status beside it. */
    Header: PopupHeader,
    /** Holds the fields, one under another. */
    FieldList,
    /** Any column of the record. */
    Field: PopupField,
});
