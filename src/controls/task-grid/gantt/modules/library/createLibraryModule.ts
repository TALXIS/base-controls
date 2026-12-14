import { Gantt } from "dhtmlx-gantt";
import ganttCss from "dhtmlx-gantt/codebase/dhtmlxgantt.css?inline";
import type { IGanttModule } from "../../interfaces";
import { Library } from "./Library";

export interface ILibraryModule extends IGanttModule<'library'> { }

const GANTT_STYLE_ID = 'talxis-dhtmlx-gantt';

//needed to avoid the direct import of the css file
const addGanttStyle = (): void => {
    if (document.getElementById(GANTT_STYLE_ID)) {
        return;
    }
    const style = document.createElement('style');
    style.id = GANTT_STYLE_ID;
    style.textContent = ganttCss;
    document.head.appendChild(style);
};

/** The free MIT build of DHTMLX Gantt. */
export const createLibraryModule = (): ILibraryModule => ({
    name: 'library',
    //the other modules read the library as they load
    priority: -100,
    onLoad: () => {
        addGanttStyle();
        return new Library({ Gantt, isPro: false });
    },
});
