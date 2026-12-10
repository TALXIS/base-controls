import type { GanttStatic } from "dhtmlx-gantt";
import { getVerticalScrollbar, WHEEL_LINE_HEIGHT } from "../chart";

/** Keeps the chart and the grid scrolled to the same rows, in the same frame. */
export class ScrollSync {
    private _chart: GanttStatic;
    private _gridScroller: HTMLElement;
    private _chartScroller?: HTMLElement;
    private _chartArea: HTMLElement;
    //the top each side was last set to by the other
    private _echoedGridTop?: number;
    private _echoedChartTop?: number;
    private _renderEventId: string;
    private _measureFrame?: number;

    constructor(chart: GanttStatic, gridScroller: HTMLElement) {
        this._chart = chart;
        this._gridScroller = gridScroller;
        this._chartArea = chart.$task;
        //native events fire before the changed position is painted
        this._gridScroller.addEventListener('scroll', this._onGridScroll, { passive: true });
        this._chartArea.addEventListener('wheel', this._onChartWheel, { passive: false });
        this._chartArea.addEventListener('mousewheel', this._onChartLegacyWheel);
        this._renderEventId = this._chart.attachEvent('onGanttRender', this._scheduleMatchScrollRange);
        this._matchScrollRange();
        this._scrollChartTo(this._gridScroller.scrollTop);
    }

    public destroy(): void {
        if (this._measureFrame !== undefined) {
            cancelAnimationFrame(this._measureFrame);
        }
        this._gridScroller.removeEventListener('scroll', this._onGridScroll);
        this._chartScroller?.removeEventListener('scroll', this._onChartScroll);
        this._chartArea.removeEventListener('wheel', this._onChartWheel);
        this._chartArea.removeEventListener('mousewheel', this._onChartLegacyWheel);
        this._chart.detachEvent(this._renderEventId);
        this._gridScroller.style.paddingBottom = '';
    }

    //the chart lays out its scrollbars after it reports the render
    private _scheduleMatchScrollRange = (): void => {
        if (this._measureFrame !== undefined) {
            cancelAnimationFrame(this._measureFrame);
        }
        this._measureFrame = requestAnimationFrame(() => {
            this._measureFrame = undefined;
            this._matchScrollRange();
        });
    };

    //the chart's horizontal scrollbar shortens its rows so it scrolls further than the grid
    private _matchScrollRange = (): void => {
        const chartScroller = this._attachChartScroller();
        const chartRange = chartScroller ? chartScroller.scrollHeight - chartScroller.clientHeight : 0;
        const scroller = this._gridScroller;
        const top = scroller.scrollTop;
        //measured without the padding since the viewport cannot shrink below it
        scroller.style.paddingBottom = '';
        const missing = Math.max(0, chartRange - (scroller.scrollHeight - scroller.clientHeight));
        scroller.style.paddingBottom = missing ? `${missing}px` : '';
        scroller.scrollTop = top;
    };

    //the chart drops its vertical scrollbar while every row fits
    private _attachChartScroller(): HTMLElement | undefined {
        const scroller = getVerticalScrollbar(this._chart);
        const current = scroller?.isConnected ? scroller : undefined;
        if (current !== this._chartScroller) {
            this._chartScroller?.removeEventListener('scroll', this._onChartScroll);
            current?.addEventListener('scroll', this._onChartScroll, { passive: true });
            this._chartScroller = current;
        }
        return current;
    }

    private _onGridScroll = (): void => {
        const top = this._gridScroller.scrollTop;
        if (top === this._echoedGridTop) {
            this._echoedGridTop = undefined;
            return;
        }
        this._scrollChartTo(top);
    };

    private _onChartScroll = (): void => {
        const top = this._chartScroller?.scrollTop ?? 0;
        if (top === this._echoedChartTop) {
            this._echoedChartTop = undefined;
            return;
        }
        if (this._gridScroller.scrollTop !== top) {
            this._gridScroller.scrollTop = top;
            //read back since the browser clamps it
            this._echoedGridTop = this._gridScroller.scrollTop;
        }
    };

    private _scrollChartTo(top: number): void {
        if (this._chart.getScrollState().y === top) {
            return;
        }
        this._chart.scrollTo(null, top);
        this._echoedChartTop = this._chartScroller?.scrollTop;
    }

    //the grid scrolls natively so both sides move by the browser's steps
    private _onChartWheel = (event: WheelEvent): void => {
        if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) {
            return;
        }
        event.stopPropagation();
        if (!this._canGridScroll(event.deltaY)) {
            return;
        }
        event.preventDefault();
        const lineHeight = event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? this._gridScroller.clientHeight : WHEEL_LINE_HEIGHT;
        this._gridScroller.scrollTop += event.deltaMode === WheelEvent.DOM_DELTA_PIXEL ? event.deltaY : event.deltaY * lineHeight;
    };

    //at either end the wheel is left to scroll the page
    private _canGridScroll(deltaY: number): boolean {
        const scroller = this._gridScroller;
        if (deltaY < 0) {
            return scroller.scrollTop > 0;
        }
        return scroller.scrollTop < scroller.scrollHeight - scroller.clientHeight - 1;
    }

    //cancelling `wheel` does not stop the chart scrolling on the legacy event
    private _onChartLegacyWheel = (event: Event): void => {
        const wheel = event as WheelEvent & { wheelDeltaX?: number; wheelDeltaY?: number };
        if (!wheel.ctrlKey && Math.abs(wheel.wheelDeltaY ?? 0) >= Math.abs(wheel.wheelDeltaX ?? 0)) {
            event.stopPropagation();
        }
    };
}
