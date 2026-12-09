import { PillRoot } from "./PillRoot";
import { PillColorful } from "./colorful";
import { PillPerson } from "./person";

/** One record of a lookup-many value. */
export const Pill = Object.assign(PillRoot, {
    /** A record drawn as a tag tinted with its own colour. */
    Colorful: PillColorful,
    /** A person drawn as their avatar, named in its tooltip. */
    Person: PillPerson,
});
