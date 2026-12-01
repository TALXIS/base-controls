import { translateLabels } from "@labels";
import { GRID_SORTING_LABELS } from "./en";

export const GRID_SORTING_LABELS_HU = translateLabels(GRID_SORTING_LABELS, {
    'gridSorting.sortTextAscending': 'A-tól Z-ig',
    'gridSorting.sortTextDescending': 'Z-től A-ig',
    'gridSorting.sortDateAscending': 'Régebbitől az újabbig',
    'gridSorting.sortDateDescending': 'Újabbtól a régebbiig',
    'gridSorting.sortNumberAscending': 'Kisebbtől a nagyobbig',
    'gridSorting.sortNumberDescending': 'Nagyobbtól a kisebbig',
    'gridSorting.sortTwoOptionsJoint': '–',
    'gridSorting.clear': 'Törlés',
    'gridSorting.menuSection': 'Rendezés',
});
