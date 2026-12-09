import { Fragment } from "react";
import { useGrid } from "../../useGridService";

/** What the modules draw over the grid, each deciding for itself whether to draw. */
export const SurfacesAdapter = () => {
    const grid = useGrid();

    return <>
        {grid.getSurfaces().map(surface => <Fragment key={surface.key}>{surface.onRender()}</Fragment>)}
    </>;
};
