import { CHECKLIST_LABELS } from '@controls/checklist/labels/en';
import { EDIT_COLUMNS_LABELS } from '@controls/dataset-control/adapters/edit-columns/labels/en';
import { EMPTY_STATE_LABELS } from '@controls/dataset-control/adapters/empty-state/labels/en';
import { PAGE_SIZE_SWITCHER_LABELS } from '@controls/dataset-control/adapters/page-size-switcher/labels/en';
import { PAGINATION_LABELS } from '@controls/dataset-control/adapters/pagination/labels/en';
import { QUICK_FIND_LABELS } from '@controls/dataset-control/adapters/quick-find/labels/en';
import { RIBBON_LABELS } from '@controls/dataset-control/adapters/ribbon/labels/en';
import { DATASET_CONTROL_LABELS } from '@controls/dataset-control/adapters/root/labels/en';
import { VIEW_SWITCHER_LABELS } from '@controls/dataset-control/adapters/view-switcher/labels/en';
import { USER_QUERIES_LABELS } from '@controls/dataset-control/modules/user-queries/labels/en';
import { DATE_TIME_LABELS } from '@fields/date-time/labels/en';
import { DURATION_LABELS } from '@fields/duration/labels/en';
import { LOOKUP_LABELS } from '@fields/lookup/labels/en';
import { TWO_OPTIONS_LABELS } from '@fields/two-options/labels/en';
import { FORM_LABELS } from '@controls/form/labels/en';
import { GRID_LABELS } from '@controls/grid/labels/en';
import { GRID_AGGREGATION_LABELS } from '@controls/grid/modules/aggregation/labels/en';
import { FILTER_OPERATORS_LABELS } from '@controls/grid/modules/filtering/adapters/dataset-column-filtering/labels/en';
import { GRID_FILTERING_LABELS } from '@controls/grid/modules/filtering/labels/en';
import { GRID_GROUPING_LABELS } from '@controls/grid/modules/grouping/labels/en';
import { PCF_DATASET_BINDING_LABELS } from '@pcf/entries/dataset-control/dataset-binding/labels/en';
import { GRID_SORTING_LABELS } from '@controls/grid/modules/sorting/labels/en';
import { NESTED_CONTROL_RENDERER_LABELS } from '@fields/nested-control-renderer/labels/en';
import { TASK_GRID_LABELS } from '@controls/task-grid/labels/en';
import { TASK_CHECKLIST_LABELS } from '@controls/task-grid/modules/task-checklist/labels/en';
import { CUSTOM_COLUMNS_LABELS } from '@controls/task-grid/modules/custom-columns/labels/en';
import { DEPENDENCIES_LABELS } from '@controls/task-grid/modules/dependencies/labels/en';
import { GANTT_LABELS } from '@controls/task-grid/gantt/labels/en';
import { LINKS_LABELS } from '@controls/task-grid/gantt/modules/links/labels/en';
import { MARKERS_LABELS } from '@controls/task-grid/gantt/modules/markers/labels/en';
import { NON_WORKING_DAYS_LABELS } from '@controls/task-grid/gantt/modules/non-working-days/labels/en';
import { TASK_TOOLTIP_LABELS } from '@controls/task-grid/gantt/modules/task-tooltip/labels/en';
import { LOOKUP_MANY_LABELS } from '@controls/task-grid/modules/lookup-many/labels/en';
import { TEMPLATES_LABELS } from '@controls/task-grid/modules/templates/labels/en';
import { ERROR_MESSAGE_BAR_LABELS } from '@ui/error-message-bar/labels/en';
import { ERROR_STATE_LABELS } from '@ui/error-state/labels/en';
import { LOADING_BOUNDARY_LABELS } from '@ui/loading-boundary/labels/en';
import { RUNTIME_EXECUTE_ERROR_LABELS } from '@controls/runtime-host/adapters/execute-error/labels/en';
import { NOTIFICATION_MESSAGE_BAR_LABELS } from '@ui/notifications/message-bar/labels/en';
import { PCF_REACT_ENTRY_LABELS } from '@pcf/entries/root/labels/en';
import type { ILabelSet } from '..';

/** Every label set base-controls defines, for reading a consumer's translations of them. */
export const BASE_CONTROLS_LABEL_SETS: ILabelSet[] = [
    CHECKLIST_LABELS,
    EDIT_COLUMNS_LABELS,
    EMPTY_STATE_LABELS,
    PAGE_SIZE_SWITCHER_LABELS,
    PAGINATION_LABELS,
    QUICK_FIND_LABELS,
    RIBBON_LABELS,
    DATASET_CONTROL_LABELS,
    VIEW_SWITCHER_LABELS,
    USER_QUERIES_LABELS,
    DATE_TIME_LABELS,
    DURATION_LABELS,
    LOOKUP_LABELS,
    TWO_OPTIONS_LABELS,
    FORM_LABELS,
    GRID_LABELS,
    GRID_AGGREGATION_LABELS,
    FILTER_OPERATORS_LABELS,
    GRID_FILTERING_LABELS,
    GRID_GROUPING_LABELS,
    PCF_DATASET_BINDING_LABELS,
    GRID_SORTING_LABELS,
    NESTED_CONTROL_RENDERER_LABELS,
    TASK_GRID_LABELS,
    TASK_CHECKLIST_LABELS,
    CUSTOM_COLUMNS_LABELS,
    DEPENDENCIES_LABELS,
    GANTT_LABELS,
    LINKS_LABELS,
    MARKERS_LABELS,
    NON_WORKING_DAYS_LABELS,
    TASK_TOOLTIP_LABELS,
    LOOKUP_MANY_LABELS,
    TEMPLATES_LABELS,
    ERROR_MESSAGE_BAR_LABELS,
    ERROR_STATE_LABELS,
    LOADING_BOUNDARY_LABELS,
    RUNTIME_EXECUTE_ERROR_LABELS,
    NOTIFICATION_MESSAGE_BAR_LABELS,
    PCF_REACT_ENTRY_LABELS,
];
