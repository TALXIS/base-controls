import { Body } from './body';
import { Footer } from './footer';

export const LinksUi = {
    /** Holds the fields below the header. */
    Body,
    /** The band at the bottom, below a divider; `Footer.Start` and `Footer.End` are its two sides. */
    Footer,
};

/** The pieces a tooltip is built from besides its adapters. */
export type ILinksUi = typeof LinksUi;
