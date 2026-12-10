import type * as TaskGanttNamespace from './namespace';

export * as TaskGantt from './namespace';
/** The parts of the Gantt, attached to the Gantt itself. */
export type ITaskGanttParts = Omit<typeof TaskGanttNamespace, 'Root'>;
/** The tasks of a `TaskGrid.DatasetControl` on a timeline, with the parts it is drawn from. */
export type ITaskGanttNamespace = typeof TaskGanttNamespace;
export * from './interfaces';
export * from './labels';
export type { IGanttTheme, IGanttStyles, GanttStylesHook } from './theme';
export type { IGanttOverlay, IGanttOverlayEvents } from './overlay';
export { useGantt, useGanttModule, useGanttService, useProvideGanttService } from './context';
export type { ITaskGanttProps, ITaskGanttComponents } from './TaskGantt';
export type {
    ITaskGanttUi,
} from "./ui";
export type { IGanttSchedule, IGanttSpan, GanttSpanEdge, IGanttDurationHookParameters, GanttDurationHook, IGanttSnapHookParameters, GanttSnapHook } from './schedule';
export type { IGanttZooming, IGanttZoomingEvents, IGanttScaleLabelHookParameters, GanttScaleLabelHook, IGanttZoom, IGanttSavedZoom } from './zooming';
export type { IGanttTimeline, IGanttCellClassHookParameters, GanttCellClassHook, GanttScaleCellClassHook } from './timeline';
export type { IGanttDragging, IGanttDraggingEvents } from './dragging';
export type { IGanttTasks, IGanttTaskHookParameters, GanttTaskHook, IGanttTaskClassHookParameters, GanttTaskClassHook, GanttRowClassHook } from './tasks';
export { GANTT_TASK_ID_ATTRIBUTE } from './chart';
export { LINKS_LABELS, LINKS_LABELS_CS, LINKS_LABELS_HU, LINKS_LABELS_PL, LINKS_LABELS_SV, MARKERS_LABELS, MARKERS_LABELS_CS, MARKERS_LABELS_HU, MARKERS_LABELS_PL, MARKERS_LABELS_SV, NON_WORKING_DAYS_LABELS, NON_WORKING_DAYS_LABELS_CS, NON_WORKING_DAYS_LABELS_HU, NON_WORKING_DAYS_LABELS_PL, NON_WORKING_DAYS_LABELS_SV, TASK_TOOLTIP_LABELS, TASK_TOOLTIP_LABELS_CS, TASK_TOOLTIP_LABELS_HU, TASK_TOOLTIP_LABELS_PL, TASK_TOOLTIP_LABELS_SV, createBarDraggingModule, createLibraryModule, createLinksModule, createMarkersModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, createNonWorkingDaysModule, createProLibraryModule, createTaskDrawingModule, createTaskSelectionModule, createTaskTooltipModule, useLinkTooltip, useMarker, useTaskTooltip } from './modules';
export type { IBarDragging, IBarDraggingModule, IBarDraggingParameters, ILibrary, ILibraryModule, ILinkTooltipComponents, ILinkTooltipContext, ILinks, ILinksComponents, ILinksModule, ILinksNamespace, ILinksParameters, ILinksParts, ILinksUi, IMarker, IMarkerContext, IMarkers, IMarkersComponents, IMarkersEvents, IMarkersModule, IMarkersNamespace, IMarkersParameters, IMarkersStore, IMarkersUi, IMemoryMarker, IMemoryMarkersModuleParameters, IMemoryNonWorkingDay, IMemoryNonWorkingDaysModuleParameters, INonWorkingDay, INonWorkingDays, INonWorkingDaysComponents, INonWorkingDaysEvents, INonWorkingDaysModule, INonWorkingDaysNamespace, INonWorkingDaysParameters, INonWorkingDaysStore, INonWorkingDaysUi, IProLibraryModuleParameters, IProjectMarkersParameters, ITaskDrawing, ITaskDrawingComponents, ITaskDrawingModule, ITaskDrawingNamespace, ITaskDrawingParameters, ITaskDrawingUi, ITaskSelection, ITaskSelectionModule, ITaskSelectionNamespace, ITaskSelectionParameters, ITaskTooltip, ITaskTooltipComponents, ITaskTooltipContext, ITaskTooltipModule, ITaskTooltipNamespace, ITaskTooltipParameters, ITaskTooltipParts, ITaskTooltipUi, ITodayMarkerParameters, MarkerChipDirection, MarkerLineStyle } from './modules';
