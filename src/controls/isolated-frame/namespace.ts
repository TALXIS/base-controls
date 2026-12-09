import { Host } from './adapters/host';
import { IsolatedFrameUi } from './ui';

export const IsolatedFrame = {
    /** Draws the iframe an isolated frame runs in, and shows in its place why it failed to load. */
    Host,
    /** The isolated frame as plain UI, with nothing loaded into it. */
    Ui: IsolatedFrameUi,
};

/** The parts an isolated component is drawn with; `createIsolatedComponent` builds the component itself. */
export type IIsolatedFrameNamespace = typeof IsolatedFrame;
