import { LabelLock } from "./lock";
import { RequiredMark } from "./required-mark";
import { LabelText } from "./text";
import type { CellRequiredLevel } from "../components";

/** What the label's text is handed. */
export interface ILabelTextRenderProps {
    className: string;
    text: string;
}

/** What the required mark is handed. */
export interface IRequiredMarkRenderProps {
    className: string;
    requiredLevel: Exclude<CellRequiredLevel, 'none'>;
}

/** What the lock is handed. */
export interface ILabelLockRenderProps {
    className: string;
}

/** The replaceable pieces of a cell's label. */
export interface ICellLabelComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to `FormV2.Ui.Cell.Label.Text`. */
    onRenderText: (props: ILabelTextRenderProps) => JSX.Element | null;
    /** Defaults to `FormV2.Ui.Cell.Label.RequiredMark`. */
    onRenderRequiredMark: (props: IRequiredMarkRenderProps) => JSX.Element | null;
    /** Shown while the field cannot be changed; defaults to `FormV2.Ui.Cell.Label.Lock`. */
    onRenderLock: (props: ILabelLockRenderProps) => JSX.Element | null;
}

/** The defaults for {@link ICellLabelComponents}. */
export const CellLabelComponents: ICellLabelComponents = {
    onRender: props => <div {...props} />,
    onRenderText: props => <LabelText {...props} />,
    onRenderRequiredMark: props => <RequiredMark {...props} />,
    onRenderLock: props => <LabelLock {...props} />,
};
