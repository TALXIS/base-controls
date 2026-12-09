import { IComboBoxStyles, IDatePickerStyles, ITextFieldStyles, IToggleStyleProps, IToggleStyles } from "@fluentui/react";
import { DeepPartial } from "@talxis/client-libraries";
import { createThemeBuilder, ITheme } from "@theme";
import { getJustifyContent, IAlignment } from "@core";
import type { ISettings } from "../../../runtime/settings";
import type { ICell } from "../root/Cell";
import type { ICells } from "../root/Cells";

//the component styles depend only on the column alignment
const componentStylesByAlignment = new Map<IAlignment, DeepPartial<ITheme>['components']>();

export interface ICellThemeParameters {
    settings: ISettings;
    fluentTheme: ITheme;
    cells: ICells;
    /** The cell this is the theme of. */
    cell: ICell;
}

/** The theme a cell and everything drawn in it takes. */
export interface ICellTheme {
    /** Sets the theme the cell's theme is worked out from in place of the grid's. */
    setSeed(seed: ITheme | undefined): void;
    get(): ITheme;
}

export class CellTheme implements ICellTheme {
    private _settings: ISettings;
    private _fluentTheme: ITheme;
    private _cells: ICells;
    private _cell: ICell;
    private _seed?: ITheme;

    constructor(parameters: ICellThemeParameters) {
        this._settings = parameters.settings;
        this._fluentTheme = parameters.fluentTheme;
        this._cells = parameters.cells;
        this._cell = parameters.cell;
    }

    public setSeed(seed: ITheme | undefined): void {
        this._seed = seed;
    }

    public get(): ITheme {
        const builder = createThemeBuilder({ theme: this._seed ?? this._fluentTheme });
        //an unseeded cell takes its row's background
        if (!this._seed) {
            builder.colors.background = this._rowBackground;
        }
        const record = this._cell.getRecord();
        //before the hooks so a hook gets the last word
        builder.edit(`cell|${this._cell.getAlignment()}`, theme => this._applyCellStyling(theme));
        this._cells.applyCellThemeHooks(builder, { record, columnName: this._cell.getColumnName() });
        return builder.getTheme();
    }

    /** Drops the control's own border and applies the column's alignment. */
    private _applyCellStyling(theme: ITheme): void {
        theme.semanticColors.inputBackground = theme.semanticColors.bodyBackground;
        theme.semanticColors.inputBorder = 'transparent';
        theme.semanticColors.inputBorderHovered = 'transparent';
        theme.semanticColors.focusBorder = 'transparent';
        theme.semanticColors.disabledBorder = 'transparent';
        theme.semanticColors.inputFocusBorderAlt = 'transparent';
        theme.effects.underlined = false;
        theme.components = { ...theme.components, ...this._getComponentStyles() };
    }

    /** The background of the row this cell is in. */
    private get _rowBackground(): string {
        const gridTheme = this._fluentTheme;
        if (!this._settings.isZebraEnabled() || this._isEvenRow) {
            return gridTheme.semanticColors.bodyBackground;
        }
        //the faintest step off the surface Fluent has.
        return gridTheme.palette.neutralLighterAlt;
    }

    private get _isEvenRow(): boolean {
        return (this._cell.getNode()?.rowIndex ?? 0) % 2 === 0;
    }

    /** How a control reads in a column of this alignment. */
    private _getComponentStyles(): DeepPartial<ITheme>['components'] {
        const alignment = this._cell.getAlignment();
        const cached = componentStylesByAlignment.get(alignment);
        if (cached) {
            return cached;
        }
        const styles = {
            'TextField': {
                styles: {
                    field: {
                        textAlign: alignment
                    }
                } as ITextFieldStyles
            },
            'ComboBox': {
                styles: {
                    input: {
                        textAlign: alignment === 'right' ? 'right' : undefined,
                        paddingRight: alignment === 'right' ? 8 : undefined,
                    }
                } as IComboBoxStyles
            },
            'DatePicker': {
                styles: {
                    root: {
                        '.ms-TextField-field': {
                            paddingRight: alignment === 'right' ? 8 : undefined,
                            textAlign: alignment === 'right' ? 'right' : 'left'
                        }
                    } as any
                } as IDatePickerStyles
            },
            'Toggle': {
                //in place of the theme's own Toggle entry, the pill's hover border included
                styles: (props: IToggleStyleProps): Partial<IToggleStyles> => ({
                    root: {
                        justifyContent: getJustifyContent(alignment)
                    },
                    pill: !props.checked && !props.disabled && {
                        selectors: {
                            ':hover': {
                                borderColor: props.theme.semanticColors.smallInputBorder
                            }
                        }
                    }
                })
            }
        } as any;
        componentStylesByAlignment.set(alignment, styles);
        return styles;
    }
}
