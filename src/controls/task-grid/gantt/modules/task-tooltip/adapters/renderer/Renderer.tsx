import { Card } from "@ui";
import { useTaskTooltip } from "../surface/context";
import { Callout } from "../callout";
import { Header } from "../header";
import { FieldList } from "../field-list";
import { Progress } from "../progress";
import { DateRange } from "../date-range";
import { IRendererComponents } from "./components";

export interface IRendererProps {
    components?: IRendererComponents;
}

/** The default tooltip: the task's name and status, its progress when mapped, and when it runs. */
export const Renderer = (props: IRendererProps) => {
    const components = props.components ?? {};
    const { gantt } = useTaskTooltip();
    const isProgressMapped = !!gantt.getTaskRuntime().getFieldMapping().percentComplete;

    return <Callout components={components.callout}>
        <Header components={components.header} />
        {isProgressMapped && <Card.Body components={components.body}>
            <FieldList components={components.fieldList}>
                <Progress components={components.progress} />
            </FieldList>
        </Card.Body>}
        <Card.Footer components={components.footer}>
            <FieldList components={components.fieldList}>
                <DateRange components={components.dateRange} />
            </FieldList>
        </Card.Footer>
    </Callout>;
};
