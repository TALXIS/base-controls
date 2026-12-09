import { GoogleMap } from './map';
import { Popup } from './popup';

export const GoogleMapsUi = {
    /** A Google map without its default controls, with the `Container` its slot draws. */
    Map: GoogleMap,
    /** Google's info window drawn as a Fluent callout, with the `Window` its slot draws. */
    Popup,
};

/** The Google map as plain UI, with no runtime behind it. */
export type IGoogleMapsUi = typeof GoogleMapsUi;
