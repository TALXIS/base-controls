import { useMemo } from "react";
import { DatasetControl } from "@controls/dataset-control";
import { useLabels } from "@labels";
import { GRID_LABELS } from "../../../labels";
import { useGridComponents } from "../../../context";
import { getEmptyStateStyles } from "./styles";

/** What the grid shows while it has no rows. */
export const EmptyStateAdapter = () => {
    const labels = useLabels(GRID_LABELS);
    const components = useGridComponents();
    const styles = useMemo(() => getEmptyStateStyles(), []);

    return <DatasetControl.Ui.EmptyState className={styles.emptyStateOverlay} message={labels.get('grid.noRecordsFound')} components={components.overlays?.emptyState} />;
};
