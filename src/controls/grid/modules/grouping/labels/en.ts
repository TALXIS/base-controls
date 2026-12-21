import { defineLabels } from "@labels";

/** Every localizable string this module renders. */
export const GRID_GROUPING_LABELS = defineLabels({
    'gridGrouping.group': 'Group',
    'gridGrouping.ungroup': 'Ungroup',
    'gridGrouping.maximumGroupChildrenLimitReached': 'The maximum limit of {{maxGroupChildren}} child records has been reached. Records above this limit will not be loaded.',
    /** What a grouped column is named in its header tooltip. */
    'gridGrouping.headerTitle': 'Group',
    /** What this module's section of a column's menu is called. */
    'gridGrouping.menuSection': 'Grouping',
    /** What opening one more level of groups is called. */
    'gridGrouping.expandLevel': 'Expand one level',
    /** What closing one level of groups is called. */
    'gridGrouping.collapseLevel': 'Collapse one level',
    /** What a closed row's chevron does. */
    'gridGrouping.expand': 'Expand',
    /** What an open row's chevron does. */
    'gridGrouping.collapse': 'Collapse',
    /** What a selection refused for a group too big to load whole says. */
    'gridGrouping.selectionPartlyLoadedMessage': 'A selected group holds more than {{max}} records, so not all of them can be loaded. Expand the group and select its records.',
    /** What a selection refused for needing too many groups loaded says. */
    'gridGrouping.selectionGroupLimitMessage': 'This selection would need more than {{max}} groups loaded. Select fewer groups, or expand a group and select its records.',
    /** What the grid shows while a selection loads the records of its groups. */
    'gridGrouping.selectionLoadingMessage': 'Selecting records…',
    /** The same, once the selection's size is known. */
    'gridGrouping.selectionLoadingCountMessage': 'Selecting {{count}} records…',
});
