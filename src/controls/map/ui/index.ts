import { Container } from './container';
import { Marker } from './marker';
import { Skeleton } from './skeleton';
import { PopupBody } from './popup/body';
import { PopupFooter } from './popup/footer';

export const MapUi = {
    /** The box the map is drawn in. */
    Container,
    /** The Fluent pin both map libraries draw, with the `Pin` its slot draws. */
    Marker,
    /** The pieces a pin's popup is built from besides its adapters. */
    Popup: {
        /** Holds the fields below the header. */
        Body: PopupBody,
        /** The band at the bottom, below a divider; `Footer.Start` and `Footer.End` are its two sides. */
        Footer: PopupFooter,
    },
    /** Stands in for a `DatasetControl` with a map body while it loads. */
    Skeleton,
};

/** The map's own UI, with no runtime behind it. */
export type IMapUi = typeof MapUi;
