import { Frame } from './frame';

export const IsolatedFrameUi = {
    /** The iframe an isolated component is drawn in. */
    Frame,
};

/** The isolated frame as plain UI, with nothing loaded into it. */
export type IIsolatedFrameUi = typeof IsolatedFrameUi;
