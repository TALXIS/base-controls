import { Card } from "@ui";
import { Callout } from "../callout";
import { Header } from "../header";
import { FieldList } from "../field-list";
import { Predecessor } from "../predecessor";
import { Successor } from "../successor";
import { DateRange } from "../date-range";
import { IRendererComponents } from "./components";

export interface IRendererProps {
    components?: IRendererComponents;
}

/** The default dependency tooltip: its type, its two tasks and the dates it links. */
export const Renderer = (props: IRendererProps) => {
    const components = props.components ?? {};
    return <Callout components={components.callout}>
        <Header components={components.header} />
        <Card.Body components={components.body}>
            <FieldList components={components.fieldList}>
                <Predecessor components={components.predecessor} />
                <Successor components={components.successor} />
            </FieldList>
        </Card.Body>
        <Card.Footer components={components.footer}>
            <FieldList components={components.fieldList}>
                <DateRange components={components.dateRange} />
            </FieldList>
        </Card.Footer>
    </Callout>;
};
