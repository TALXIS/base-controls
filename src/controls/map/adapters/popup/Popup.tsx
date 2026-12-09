import { IMapPopupComponents } from "./components";
import { MapPopupRenderer } from "./MapPopupRenderer";
import { useMapRecord } from "../../context";

export interface IMapPopupContentProps {
    components?: IMapPopupComponents;
}

/** What a pin's popup shows: `onRender`'s content, or the default popup. */
export const MapPopupContent = (props: IMapPopupContentProps) => {
    const { onRender, ...components } = props.components ?? {};
    const record = useMapRecord();
    return onRender ? onRender({ record }) : <MapPopupRenderer components={components} />;
};
