/** Ambient types for the Monaco editor behind the live Grid examples. */
export const gridSandboxDeclarations = `
declare const React: typeof import('react');
/** One place to hook into; what add returns takes the hook back off. */
interface IHookPoint<THook extends (...args: any[]) => void> {
    add(hook: THook, priority?: number): () => void;
}
declare const dayjs: typeof import('dayjs');
declare const confetti: typeof import('canvas-confetti');
/** Sanitizes HTML before it is drawn, from dompurify. */
declare const DOMPurify: typeof import('dompurify').default;
/** react-simple-wysiwyg's HTML editor, with its toolbar. */
declare const DefaultEditor: typeof import('react-simple-wysiwyg').DefaultEditor;
type Dayjs = import('dayjs').Dayjs;

/** What React's types say about JSX, for an editor that cannot load them. */
declare namespace JSX {
    type Element = any;
    interface IntrinsicElements {
        [name: string]: any;
    }
    interface ElementAttributesProperty {
        props: {};
    }
    interface ElementChildrenAttribute {
        children: {};
    }
    interface IntrinsicAttributes {
        key?: React.Key | null;
    }
}

/** The React types examples name, for an editor that cannot load React's own. */
declare namespace React {
    type Key = string | number;
    type ReactNode = any;
    type ReactElement<P = any> = any;
    type CSSProperties = any;
    type HTMLAttributes<T> = any;
    type ComponentType<P = {}> = any;
    type ComponentProps<T> = any;
    type FC<P = {}> = any;
    type RefObject<T> = { readonly current: T | null };
}

declare const ActionButton: typeof import('@fluentui/react').ActionButton;
declare const Checkbox: typeof import('@fluentui/react').Checkbox;
declare const ChoiceGroup: typeof import('@fluentui/react').ChoiceGroup;
/** Fluent's command bar, with its menus drawn in the application's theme. */
declare const CommandBar: (props: import('@fluentui/react').ICommandBarProps) => JSX.Element;
declare const DefaultButton: typeof import('@fluentui/react').DefaultButton;
declare const DocumentCard: typeof import('@fluentui/react').DocumentCard;
declare const DocumentCardActivity: typeof import('@fluentui/react').DocumentCardActivity;
declare const DocumentCardDetails: typeof import('@fluentui/react').DocumentCardDetails;
declare const DocumentCardImage: typeof import('@fluentui/react').DocumentCardImage;
declare const DocumentCardTitle: typeof import('@fluentui/react').DocumentCardTitle;
declare const Dropdown: typeof import('@fluentui/react').Dropdown;
declare const Pivot: typeof import('@fluentui/react').Pivot;
declare const PivotItem: typeof import('@fluentui/react').PivotItem;
declare const FontWeights: typeof import('@fluentui/react').FontWeights;
declare const Icon: typeof import('@fluentui/react').Icon;
declare const IconButton: typeof import('@fluentui/react').IconButton;
declare const ImageFit: typeof import('@fluentui/react').ImageFit;
declare const Label: typeof import('@fluentui/react').Label;
declare const Link: typeof import('@fluentui/react').Link;
declare const mergeStyleSets: typeof import('@fluentui/react').mergeStyleSets;
declare const MessageBar: typeof import('@fluentui/react').MessageBar;
declare const MessageBarButton: typeof import('@fluentui/react').MessageBarButton;
declare const MessageBarType: typeof import('@fluentui/react').MessageBarType;
declare const Panel: typeof import('@talxis/base-controls').Panel;
declare const PanelType: typeof import('@fluentui/react').PanelType;
declare const PrimaryButton: typeof import('@fluentui/react').PrimaryButton;
declare const ProgressIndicator: typeof import('@fluentui/react').ProgressIndicator;
declare const SearchBox: typeof import('@fluentui/react').SearchBox;
declare const Separator: typeof import('@fluentui/react').Separator;
declare const Slider: typeof import('@fluentui/react').Slider;
declare const Spinner: typeof import('@talxis/base-controls').Spinner;
declare const Stack: typeof import('@fluentui/react').Stack;
/** Registers Fluent's icon font; a new window, such as an isolated frame, needs it once. */
declare const initializeIcons: typeof import('@fluentui/react').initializeIcons;
/** Fluent's Text component, merged into the DOM's Text type. */
declare var Text: { new (data?: string): Text; prototype: Text };
interface Text extends React.Component<ITextProps> {
    props: ITextProps;
}
declare const TextField: typeof import('@fluentui/react').TextField;
declare const Toggle: typeof import('@fluentui/react').Toggle;
declare const TooltipHost: typeof import('@fluentui/react').TooltipHost;

type IButtonProps = import('@fluentui/react').IButtonProps;
type ILinkProps = import('@fluentui/react').ILinkProps;
type ICheckProps = import('@fluentui/react').ICheckProps;
type ICalloutProps = import('@fluentui/react').ICalloutProps;
type ICheckboxProps = import('@fluentui/react').ICheckboxProps;
type IChoiceGroupOption = import('@fluentui/react').IChoiceGroupOption;
type ICommandBarItemProps = import('@fluentui/react').ICommandBarItemProps;
type ICommandBarProps = import('@fluentui/react').ICommandBarProps;
type IContextualMenuItem = import('@fluentui/react').IContextualMenuItem;
type IPanelProps = import('@fluentui/react').IPanelProps;
type IContextualMenuProps = import('@fluentui/react').IContextualMenuProps;
type IDropdownOption = import('@fluentui/react').IDropdownOption;
type IIconProps = import('@fluentui/react').IIconProps;
type IMessageBarProps = import('@fluentui/react').IMessageBarProps;
type IShimmerProps = import('@fluentui/react').IShimmerProps;
type ISpinnerProps = import('@fluentui/react').ISpinnerProps;
type ITextProps = import('@fluentui/react').ITextProps;
type ITooltipHostProps = import('@fluentui/react').ITooltipHostProps;
type Target = import('@fluentui/react').Target;

declare namespace ComponentFramework {
    interface EntityReference {
        id: { guid: string };
        etn?: string;
        name: string;
    }
    interface Context<TInputs = any, TOutputs = any> {
        client: any;
        device: any;
        factory: any;
        formatting: any;
        mode: any;
        navigation: any;
        resources: any;
        userSettings: any;
        utils: any;
        webAPI: any;
        parameters: TInputs;
        updatedProperties: string[];
        events: any;
        fluentDesignLanguage?: any;
    }
    namespace PropertyHelper.DataSetApi {
        namespace Types {
            type ConditionOperator = -1 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 12 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 22 | 23 | 25 | 26 | 27 | 28 | 29 | 33 | 34 | 37 | 38 | 49 | 70 | 75 | 76 | 77 | 78 | 79 | 87;
            /** 0 for and, 1 for or. */
            type FilterOperator = 0 | 1;
            /** 0 for ascending, 1 for descending. */
            type SortDirection = -1 | 0 | 1;
        }
        interface SortStatus {
            name: string;
            sortDirection: Types.SortDirection;
        }
        interface ConditionExpression {
            attributeName: string;
            conditionOperator: Types.ConditionOperator;
            value: string | string[];
            entityAliasName?: string;
        }
        interface FilterExpression {
            conditions: ConditionExpression[];
            filterOperator: Types.FilterOperator;
            filters?: FilterExpression[];
        }
    }
}

interface IEventEmitter<T extends { [K in keyof T]: (...args: any[]) => any }> {
    /** Returns the function that removes the listener again. */
    addEventListener<K extends keyof T>(event: K, callback: T[K]): () => void;
    removeEventListener<K extends keyof T>(event: K, callbackToRemove: T[K]): void;
    dispatchEvent<K extends keyof T>(event: K, ...args: Parameters<T[K]>): boolean;
    clearEventListeners<K extends keyof T>(eventsToIgnore?: Set<K>): void;
}

declare class EventEmitter<T extends { [K in keyof T]: (...args: any[]) => any }> implements IEventEmitter<T> {
    addEventListener<K extends keyof T>(event: K, callback: T[K]): () => void;
    removeEventListener<K extends keyof T>(event: K, callbackToRemove: T[K]): void;
    dispatchEvent<K extends keyof T>(event: K, ...args: Parameters<T[K]>): boolean;
    clearEventListeners<K extends keyof T>(eventsToIgnore?: Set<K>): void;
}

/** Runs in place of the default action handed to it as defaultAction. */
type IInterceptor<T extends { [K in keyof T]: (parameters: any) => any }, K extends keyof T> = (parameters: Parameters<T[K]>[0], defaultAction: (parameters: Parameters<T[K]>[0]) => ReturnType<T[K]>) => ReturnType<T[K]>;

type DataType = 'SingleLine.Text' | 'SingleLine.TextArea' | 'SingleLine.Email' | 'SingleLine.Phone' | 'SingleLine.URL' | 'Multiple' | 'Whole.None' | 'Decimal' | 'DateAndTime.DateAndTime' | 'DateAndTime.DateOnly' | 'Currency' | 'OptionSet' | 'MultiSelectPicklist' | 'TwoOptions' | 'Lookup.Simple' | 'Lookup.Owner' | 'Lookup.Customer' | 'Lookup.Regarding' | 'Whole.Language' | 'Whole.Duration' | 'Whole.TimeZone' | 'File' | 'Image' | 'Enum' | 'Object';

declare class DataTypes {
    static readonly SingleLineText: 'SingleLine.Text';
    static readonly SingleLineTextArea: 'SingleLine.TextArea';
    static readonly SingleLineEmail: 'SingleLine.Email';
    static readonly SingleLinePhone: 'SingleLine.Phone';
    static readonly SingleLineUrl: 'SingleLine.URL';
    static readonly Multiple: 'Multiple';
    static readonly WholeNone: 'Whole.None';
    static readonly Decimal: 'Decimal';
    static readonly Fp: 'Decimal';
    static readonly DateAndTimeDateAndTime: 'DateAndTime.DateAndTime';
    static readonly DateAndTimeDateOnly: 'DateAndTime.DateOnly';
    static readonly Currency: 'Currency';
    static readonly OptionSet: 'OptionSet';
    static readonly MultiSelectOptionSet: 'MultiSelectPicklist';
    static readonly TwoOptions: 'TwoOptions';
    static readonly LookupSimple: 'Lookup.Simple';
    static readonly LookupOwner: 'Lookup.Owner';
    static readonly LookupCustomer: 'Lookup.Customer';
    static readonly LookupRegarding: 'Lookup.Regarding';
    static readonly WholeLanguage: 'Whole.Language';
    static readonly WholeDuration: 'Whole.Duration';
    static readonly WholeTimeZone: 'Whole.TimeZone';
    static readonly File: 'File';
    static readonly Image: 'Image';
    static readonly Enum: 'Enum';
    static readonly Object: 'Object';
    static IsLookup(dataType: DataType): boolean;
    static GetAll(): Exclude<DataType, 'Lookup.Regarding'>[];
}

type OperatorName = 'like' | 'not-like' | 'eq' | 'ne' | 'not-null' | 'null' | 'yesterday' | 'today' | 'tomorrow' | 'last-seven-days' | 'next-seven-days' | 'last-week' | 'this-week' | 'last-month' | 'this-month' | 'on' | 'on-or-before' | 'on-or-after' | 'last-year' | 'this-year' | 'last-x-days' | 'next-x-days' | 'last-x-months' | 'next-x-months' | 'gt' | 'ge' | 'le' | 'lt' | 'contain-values' | 'not-contain-values' | 'begins-with' | 'not-begin-with' | 'ends-with' | 'not-end-with' | 'in' | 'not-in' | 'between' | 'not-between';

interface IOperator {
    Name: OperatorName;
    Value: ComponentFramework.PropertyHelper.DataSetApi.Types.ConditionOperator;
}

declare class Operators {
    static readonly Like: IOperator;
    static readonly NotLike: IOperator;
    static readonly Equal: IOperator;
    static readonly DoesNotEqual: IOperator;
    static readonly NotNull: IOperator;
    static readonly ContainsData: IOperator;
    static readonly DoesNotContainData: IOperator;
    static readonly Yesterday: IOperator;
    static readonly Today: IOperator;
    static readonly Tomorrow: IOperator;
    static readonly Last7Days: IOperator;
    static readonly Next7Days: IOperator;
    static readonly LastWeek: IOperator;
    static readonly ThisWeek: IOperator;
    static readonly LastMonth: IOperator;
    static readonly ThisMonth: IOperator;
    static readonly On: IOperator;
    static readonly OnOrBefore: IOperator;
    static readonly OnOrAfter: IOperator;
    static readonly LastYear: IOperator;
    static readonly ThisYear: IOperator;
    static readonly LastXDays: IOperator;
    static readonly NextXDays: IOperator;
    static readonly LastXMonths: IOperator;
    static readonly NextXMonths: IOperator;
    static readonly GreaterThan: IOperator;
    static readonly GreaterThanOrEqual: IOperator;
    static readonly LessThanOrEqual: IOperator;
    static readonly LessThan: IOperator;
    static readonly ContainValues: IOperator;
    static readonly DoesNotContainValues: IOperator;
    static readonly BeginsWith: IOperator;
    static readonly DoesNotBeginWith: IOperator;
    static readonly EndsWith: IOperator;
    static readonly DoesNotEndWith: IOperator;
    static readonly In: IOperator;
    static readonly NotIn: IOperator;
    static readonly Between: IOperator;
    static readonly NotBetween: IOperator;
    static GetOperatorsForDataType(dataType: DataType): IOperator[];
    static GetValueFromName(name: OperatorName): ComponentFramework.PropertyHelper.DataSetApi.Types.ConditionOperator;
    static GetNameFromValue(value: ComponentFramework.PropertyHelper.DataSetApi.Types.ConditionOperator): string;
}

/** The operators a filter expression combines its conditions with. */
declare class Type {
    static readonly And: { Name: 'and' | 'or'; Value: 0 | 1 };
    static readonly Or: { Name: 'and' | 'or'; Value: 0 | 1 };
    static GetValueFromName(name: 'and' | 'or'): 0 | 1;
    static GetNameFromValue(value: 0 | 1): 'and' | 'or';
}

type AggregationFunction = 'count' | 'sum' | 'avg' | 'min' | 'max' | 'countcolumn';

/** none for a record, grouping for a group row, aggregation for the totals row. */
type DataProviderSummarizationType = 'none' | 'aggregation' | 'grouping';

interface IAttributeMetadata {
    IsValidForGrid?: boolean;
    /** The provider defaults it to true for most data types. */
    IsValidForUpdate?: boolean;
    /** 1 (system) or 2 (application) marks the column as required. */
    RequiredLevel?: 0 | 1 | 2 | 3;
    CanBeGrouped?: boolean;
    SupportedAggregations?: AggregationFunction[];
    SupportedFilterConditionOperators?: IOperator['Value'][];
    OptionSet?: { Color: string; Label: string; Value: number }[];
    IsGroupedOrAggregatedVirtualColumn?: boolean;
    LogicalName?: string;
    DisplayName?: string;
    Precision?: number;
    Behavior?: number;
    [key: string]: any;
}

interface ICustomColumnControl {
    /** A base control such as OptionSet, or a control registered in Dataverse. */
    name?: string;
    appliesTo: 'renderer' | 'editor' | 'both';
    bindings?: { [name: string]: { value: any; type: DataType } };
}

interface IColumn {
    name: string;
    dataType: DataType;
    displayName?: string;
    alias?: string;
    /** The grid writes it back when the user moves a column. */
    order?: number;
    /** The width in pixels, written back when the user resizes the column. */
    visualSizeFactor?: number;
    isHidden?: boolean;
    /** Whether the value is drawn as a link to the record. */
    isPrimary?: boolean;
    disableSorting?: boolean;
    isVirtual?: boolean;
    metadata?: IAttributeMetadata;
    aggregation?: { aggregationFunction: AggregationFunction; columnName?: string; alias?: string };
    grouping?: { isGrouped: boolean; alias?: string; ungroupedOrder?: number };
    controls?: ICustomColumnControl[];
}

interface IRawRecord {
    [columnName: string]: any;
}

interface IFieldValidationResult {
    error: boolean;
    errorMessage: string;
}

interface IRecordSaveOperationResult {
    recordId: string;
    success: boolean;
    /** The columns the save wrote. */
    fields: string[];
    errors?: { fieldName?: string; message: string }[];
}

interface IRecordDeleteOperationResult {
    recordId: string;
    success: boolean;
    errorMessage?: string;
}

interface IControlNotificationAction {
    message?: string;
    actions: (() => void)[];
    iconName?: string;
}

/** A notification on a record's field, drawn as a command in its cell. */
interface IAddControlNotificationOptions {
    uniqueId: string;
    /** Only the first message is shown. */
    messages: string[];
    notificationLevel?: 'ERROR' | 'RECOMMENDATION';
    text?: string;
    iconName?: string;
    /** renderedInOverflow puts the command in the cell's overflow menu. */
    buttonProps?: Partial<ICommandBarItemProps> & { renderedInOverflow?: boolean };
    /** With exactly one action, a click runs it. */
    actions?: IControlNotificationAction[];
}

interface ICustomColumnFormatting {
    primaryColor?: string;
    backgroundColor?: string;
    textColor?: string;
    className?: string;
    themeOverride?: any;
}

interface ICustomColumnComponent {
    key: string;
    onRender: (defaultControlProps: any, theme: any, container: HTMLDivElement) => void;
    onUnmount: (container: HTMLDivElement) => void;
}

interface IControlParameters {
    [key: string]: any;
    Dataset?: any;
    Record?: IRecord;
    Column?: IColumn;
    EnableNavigation?: { raw: boolean };
    ColumnAlignment?: { raw: 'left' | 'center' | 'right' | undefined };
    IsPrimaryColumn?: { raw: boolean };
    ShowErrorMessage?: { raw: boolean };
    CellType?: { raw: 'editor' | 'renderer' };
    AutoFocus?: { raw: boolean };
    IsInlineNewEnabled?: { raw: boolean };
    EnableTypeSuffix?: { raw: boolean };
    EnableOptionSetColors?: { raw: boolean };
    PrefixIcon?: { raw: IIconProps | null };
    SuffixIcon?: { raw: IIconProps | null };
}

interface IRecordUiExpression {
    setNotificationsExpression(columnName: string, notificationExpression: () => IAddControlNotificationOptions[]): void;
    setLoadingExpression(columnName: string, loadingExpression: () => boolean): void;
    setCustomControlsExpression(columnName: string, customControlExpression: (defaultCustomControls: ICustomColumnControl[]) => ICustomColumnControl[]): void;
    /** A text colour left out is worked out from the background. */
    setCustomFormattingExpression(columnName: string, customFormattingExpression: (cellTheme: any) => ICustomColumnFormatting | undefined): void;
    setControlParametersExpression(columnName: string, controlParametersExpression: (defaultParameters: IControlParameters) => IControlParameters): void;
    setCustomControlComponentExpression(columnName: string, customControlComponentExpression: () => ICustomColumnComponent | undefined): void;
}

interface IRecordExpressions {
    ui: IRecordUiExpression;
    setValidationExpression(columnName: string, validator: () => IFieldValidationResult): void;
    /** Returning undefined falls back to the raw value. */
    setValueExpression(columnName: string, valueExpression: () => any): void;
    setFormattedValueExpression(columnName: string, valueExpression: (defaultFormattedValue: string | null) => string | null): void;
    setDisabledExpression(columnName: string, disabledExpression: () => boolean): void;
    setRequiredLevelExpression(columnName: string, requiredLevelExpression: () => 'none' | 'recommended' | 'required'): void;
    setCurrencySymbolExpression(columnName: string, currencySymbolExpression: () => string): void;
}

interface IRecordEvents {
    onFieldValueChanged: (columnName: string, newValue: any) => void;
    onBeforeSaved: () => void;
    onAfterSaved: (result: IRecordSaveOperationResult) => void;
}

interface IColumnUi {
    getNotifications(): IAddControlNotificationOptions[];
    isLoading(): boolean;
    getControlParameters(currentParameters: IControlParameters): IControlParameters;
    getCustomControls(defaultCustomControls: ICustomColumnControl[]): ICustomColumnControl[];
    getCustomFormatting(cellTheme: any): ICustomColumnFormatting | undefined;
    getCustomControlComponent(): ICustomColumnComponent | undefined;
}

interface ISecurityValues {
    editable: boolean;
    readable: boolean;
    secured: boolean;
    requiredLevel?: 'none' | 'recommended' | 'required';
}

interface IColumnInfo extends IFieldValidationResult {
    security: ISecurityValues;
    type: string;
    ui: IColumnUi;
}

/** What the record's expressions say about a field's UI. */
interface FieldUi {
    getNotifications(): IAddControlNotificationOptions[];
    isLoading(): boolean;
    getControlParameters(defaultParameters: IControlParameters): IControlParameters;
    getCustomControls(defaultCustomControls: ICustomColumnControl[]): ICustomColumnControl[];
    getCustomFormatting(cellTheme: any): ICustomColumnFormatting;
    getCustomControlComponent(): ICustomColumnComponent | undefined;
}

interface IField {
    ui: FieldUi;
    getColumn(): IColumn;
    setValue(value: any): void;
    getValue(): any;
    getFormattedValue(): string | null;
    isDirty(): boolean;
    isValid(): IFieldValidationResult;
    getRequiredLevel(): 'none' | 'recommended' | 'required';
    isDisabled(): boolean;
    getCurrencySymbol(): string;
    getRecord(): IRecord;
    getColumnInfo(): IColumnInfo;
    setCustomProperty(name: string, value: any): void;
    getCustomProperty(name: string): any;
    destroy(): void;
}

interface IRecord extends IEventEmitter<IRecordEvents> {
    getRecordId(): string;
    getNamedReference(): ComponentFramework.EntityReference;
    getValue(columnName: string): any;
    getFormattedValue(columnName: string): string | null;
    /** Changes the value without saving it. */
    setValue(columnName: string, value: any): void;
    getField(columnName: string): IField;
    /** Refuses to save while a value is invalid. */
    save(): Promise<IRecordSaveOperationResult>;
    getColumnInfo(columnName: string): IColumnInfo;
    isValid(): boolean;
    isDirty(columnName?: string): boolean;
    getIndex(): number;
    expressions: IRecordExpressions;
    getCurrencySymbol(columnName: string): string;
    /** The values as loaded, before any change. */
    getRawData(): IRawRecord;
    /** The values with the unsaved changes. */
    toRawData(): IRawRecord;
    destroy(): void;
    getDataProvider(): IDataProvider;
    isSaving(): boolean;
    getSummarizationType(): DataProviderSummarizationType;
    getFields(): IField[];
    clearChanges(): void;
    setRawData(newRawData: IRawRecord): void;
    /** Whether the record was made with newRecord and is not saved yet. */
    isNew(): boolean;
    /** An inactive record is locked in the grid. */
    isActive(): boolean;
    getColumns(): IColumn[];
}

interface IAggregationMetadata {
    aggregationFunction: AggregationFunction;
    alias: string;
    columnName: string;
    /** Only needed to show several totals of one column. */
    uiColumnName?: string;
}

interface IAggregation {
    addAggregation(aggregation: IAggregationMetadata): void;
    clear(): void;
    getAggregations(): IAggregationMetadata[];
    getAggregation(alias: string): IAggregationMetadata | undefined;
    removeAggregation(alias: string): void;
}

interface IGroupByMetadata {
    alias: string;
    columnName: string;
}

interface IGrouping {
    getGroupBys(): IGroupByMetadata[];
    getGroupBy(alias: string): IGroupByMetadata | undefined;
    /** Groups by the column under the alias columnName_group, ignoring alias. */
    addGroupBy(groupBy: IGroupByMetadata, order?: number): void;
    removeGroupBy(alias: string): void;
    clear(): void;
}

interface ICommand {
    canExecute: boolean;
    children: any[];
    commandId: string;
    commandButtonId: string;
    controlType: any;
    icon: string;
    label: string;
    shouldBeVisible: boolean;
    tooltip: string;
    execute(): Promise<void>;
}

interface IRetrieveRecordCommandOptions {
    recordIds?: string[];
    specificCommands?: string[];
    filterByPriority?: boolean;
    useNestedFormat?: boolean;
    refreshAllRules?: boolean;
    isInline?: boolean;
    isGrouped?: boolean;
}

interface IAvailableColumnOptions {
    entityName?: string;
}

interface IAvailableRelatedColumn extends IColumn {
    relatedEntityName: string;
    relatedEntityPrimaryIdAttribute: string;
    relatedEntityDisplayName: string;
}

interface ICurrency {
    currencysymbol: string;
    transactioncurrencyid: string;
    currencyname: string;
}

interface IEventBubbleOptions {
    onRecordLoaded?: boolean;
    onRecordColumnValueChanged?: boolean;
    onAfterRecordSaved?: boolean;
    onAfterSaved?: boolean;
    onBeforeRecordSaved?: boolean;
}

interface IOpenDatasetItemContext {
    /** The column the record was opened from. */
    columnName?: string;
}

interface IDataProviderEventListeners {
    onNewDataLoaded: () => void;
    onBeforeNewDataLoaded: () => void;
    onFirstDataLoaded: () => void;
    /** Fired for each record a load brings in. */
    onRecordLoaded: (record: IRecord) => void;
    onRecordColumnValueChanged: (record: IRecord, columnName: string, newValue: any) => void;
    onRecordsSelected: (selectedRecordIds: string[]) => void;
    onPageSizeChanged: (pageSize: number) => void;
    onDestroyed: () => void;
    onError: (errorMessage: string, details?: any) => void;
    onLoading: (isLoading: boolean) => void;
    onBeforeFirstDataLoaded: () => void;
    onBeforeRecordSaved: (record: IRecord) => void;
    onAfterRecordSaved: (result: IRecordSaveOperationResult) => void;
    /** The legacy client API module redraws the cells and headers on it. */
    onRenderRequested: () => void;
    onRecordCommandsRetrieved: (commands: ICommand[], options?: IRetrieveRecordCommandOptions) => void;
    /** Fired once save() has saved every record. */
    onAfterSaved: (results: IRecordSaveOperationResult[]) => void;
    /** Fired once deleteRecords() has deleted the records. */
    onAfterRecordsDeleted: (results: IRecordDeleteOperationResult[]) => void;
    onNestedProviderPagingLimitReached: () => void;
}

interface IDataProviderInterceptors {
    onFirstDataLoad: () => Promise<void>;
    onOpenDatasetItem: (entityReference: ComponentFramework.EntityReference, context?: IOpenDatasetItemContext) => void;
    /** Resolve success: false with errors to report a failure. */
    onRecordSave: (record: IRecord) => Promise<IRecordSaveOperationResult>;
    onRetrieveRecordCommand: (options?: IRetrieveRecordCommandOptions) => Promise<ICommand[]>;
    onGetAvailableColumns: (options?: IAvailableColumnOptions) => Promise<IColumn[]>;
    onGetAvailableRelatedColumns: () => Promise<IAvailableRelatedColumn[]>;
    /** Has to return copies of the columns it changes. */
    columns: (columns: IColumn[]) => IColumn[];
}

interface IDataProviderProperties {
    /** Overridden by the grouping module's type. */
    groupingType: 'flat' | 'nested';
    autoSave?: boolean;
    isStandalone?: boolean;
    allowAggregationWithoutGrouping?: boolean;
    inlineRibbonButtonsIds?: Set<string>;
    hasPreviousState?: boolean;
}

/** Adds to or replaces, by name, the columns a provider offers; options.entityName names a related scope. */
type DataProviderAvailableColumnsHook = (columns: IColumn[], options?: IAvailableColumnOptions) => void;

interface IDataProviderHooks {
    /** Shapes what getAvailableColumns returns, after the provider's own columns. */
    availableColumns: IHookPoint<DataProviderAvailableColumnsHook>;
}

interface IDataProvider extends IEventEmitter<IDataProviderEventListeners> {
    /** Where consumers shape what the provider returns. */
    readonly hooks: IDataProviderHooks;
    isError(): boolean;
    getErrorMessage(): string;
    setError(error: boolean, errorMessage?: string): void;
    /** Takes effect on the next refresh(). */
    setSorting(sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]): void;
    getSorting(): ComponentFramework.PropertyHelper.DataSetApi.SortStatus[];
    /** Takes effect on the next refresh(). */
    setFiltering(filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null): void;
    getFiltering(): ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null;
    setLinking(expr: any[]): void;
    getLinking(): any[];
    setSearchQuery(query?: string): void;
    getSearchQuery(): string;
    /** Loads the records again with the current sorting, filtering, grouping and paging. */
    refresh(): Promise<IRecord[]>;
    refreshSync(): IRecord[];
    preload(): Promise<void>;
    /** While grouped, these are the group rows. */
    getRecords(): IRecord[];
    /** Every loaded record by id, including those under loaded groups. */
    getRecordsMap(): { [recordId: string]: IRecord };
    getRecordIndex(recordId: string): number;
    getSortedRecordIds(): string[];
    getPaging(): {
        totalResultCount: number;
        firstPageNumber: number;
        lastPageNumber: number;
        pageNumber: number;
        pageSize: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
        loadNextPage(): Promise<IRecord[]>;
        loadPreviousPage(): Promise<IRecord[]>;
        loadExactPage(pageNumber: number): Promise<IRecord[]>;
        reset(): void;
        setPageSize(pageSize: number): void;
        setPageNumber(pageNumber: number): void;
    };
    getColumns(): IColumn[];
    /** Every column ever set, including removed ones. */
    getColumnsMap(): { [columnName: string]: IColumn };
    setColumns(columns: IColumn[]): void;
    getAvailableColumns(options?: IAvailableColumnOptions): Promise<IColumn[]>;
    getAvailableRelatedColumns(): Promise<IAvailableRelatedColumn[]>;
    getQuickFindColumns(): IColumn[];
    /** Without records, saves every dirty record. */
    save(records?: IRecord[]): Promise<IRecordSaveOperationResult[]>;
    isDirty(): boolean;
    isValid(): boolean;
    getDirtyRecordIds(): string[];
    getInvalidRecordIds(): string[];
    clearChanges(): void;
    newRecord(options?: { rawData?: IRawRecord; index?: number; recordId?: string; position?: 'start' | 'end' }): IRecord;
    deleteRecords(recordIds: string[]): Promise<{ success: boolean; results: IRecordDeleteOperationResult[] }>;
    setRecordRawData(recordId: string, newRawData: IRawRecord): void;
    getRawData(): IRawRecord[];
    getRawDataMap(): { [recordId: string]: IRawRecord };
    getRawRecord(recordId: string): IRawRecord | undefined;
    getTitle(): string;
    setTitle(title: string): void;
    getCurrencies(): ICurrency[];
    setCurrencies(currencies: ICurrency[]): void;
    getRecordCurrencySymbol(record: IRecord, columnName: string): string;
    /** Runs the onOpenDatasetItem interceptor. */
    openDatasetItem(entityReference: ComponentFramework.EntityReference, context?: IOpenDatasetItemContext): void;
    getMetadata(): any;
    setMetadata(metadata: any): void;
    getDataSource(): any;
    setDataSource(dataSource: any): void;
    getEntityName(): string;
    getViewId(): string;
    setViewId(id: string): void;
    isLoading(): boolean;
    /** Whether the first load has been requested, by a refresh or a page load. */
    isFirstLoadRequested(): boolean;
    getLoadingMessage(): string;
    /** The message shows in the grid's loading overlay. */
    setLoading(value: boolean, message?: string): void;
    addEventListener<K extends keyof IDataProviderEventListeners>(event: K, eventListener: IDataProviderEventListeners[K]): () => void;
    setInterceptor<K extends keyof IDataProviderInterceptors>(name: K, interceptor: IInterceptor<IDataProviderInterceptors, K>): void;
    setProperty<K extends keyof IDataProviderProperties>(name: K, value: IDataProviderProperties[K]): void;
    getProperty<K extends keyof IDataProviderProperties>(name: K): IDataProviderProperties[K];
    setCustomProperty(name: string, value: any): void;
    getCustomProperty(name: string): any;
    isDestroyed(): boolean;
    destroy(): void;
    /** Fires onRenderRequested. */
    requestRender(): void;
    retrieveRecordCommand(options?: IRetrieveRecordCommandOptions): Promise<ICommand[]>;
    aggregation: IAggregation;
    grouping: IGrouping;
    getParentRecordId(): string;
    getParentDataProvider(): IDataProvider | null;
    createNewDataProvider(eventBubbleOptions?: IEventBubbleOptions): IDataProvider;
    getGroupedRecordDataProviders(allLevels?: boolean): IDataProvider[];
    createGroupedRecordDataProvider(group: IRecord): IDataProvider;
    /** The provider of the records under a group row. */
    getGroupedRecordDataProvider(groupedRecordId: string): IDataProvider | null;
    getTopLevelDataProvider(): IDataProvider;
    isTopLevelDataProvider(): boolean;
    getSummarizationType(): DataProviderSummarizationType;
    getNestingLevel(): number;
    /** Leaves group row ids out unless includeGroupRecordIds is set. */
    getSelectedRecordIds(options?: { includeGroupRecordIds?: boolean; includeChildrenRecordIds?: boolean }): string[];
    setSelectedRecordIds(ids: string[]): void;
    toggleSelectedRecordId(recordId: string, options?: { clearExisting?: boolean }): void;
    clearSelectedRecordIds(): void;
}

interface IRetrievedData {
    data: { [key: string]: any }[];
    totalRecordCount: number;
    hasNextPage: boolean;
}

type GetDataEvent = 'refresh' | 'loadExactPage' | 'loadPreviousPage' | 'loadNextPage';

interface IMemoryProviderEntityMetadata {
    PrimaryIdAttribute: string;
    /** The column drawn as a link to the record. */
    PrimaryNameAttribute?: string;
    LogicalName?: string;
    DisplayName?: string;
    DisplayCollectionName?: string;
    EntitySetName?: string;
    LogicalCollectionName?: string;
    PrimaryImageAttribute?: string;
    ObjectTypeCode?: number;
    IsActivity?: boolean;
    EntityColor?: string;
    /** The columns setSearchQuery looks in. */
    QuickFindColumns?: string[];
}

interface IMemoryDataProviderOptions {
    /** The rows, or the rows as JSON. */
    dataSource: IRawRecord[] | string;
    metadata: IMemoryProviderEntityMetadata;
    columns?: IColumn[];
    /** Every record on one page unless given. */
    pageSize?: number;
    sorting?: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[];
    filtering?: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression;
    searchQuery?: string;
    /** Formats the values the controls draw. */
    formatting?: IFormatting;
}

interface IMemoryProvider extends IDataProvider {
    getDataSource(): IRawRecord[];
    setMetadata(metadata: IMemoryProviderEntityMetadata): void;
    getMetadata(): IMemoryProviderEntityMetadata;
    getDataSourceIndex(recordId: string): number | undefined;
}

interface DataProvider extends IDataProvider {}

/** DataProvider.CONST holds the ids the grid and the providers reserve. */
declare abstract class DataProvider {
    static CONST: {
        KEY_SPLITTER: string;
        /** What a group row's record id starts with. */
        GROUP_PREFIX: string;
        DEFAULT_PAGE_SIZE_SUBGRID: number;
        DEFAULT_PAGE_SIZE_GRID: number;
        RIBBON_BUTTONS_COLUMN_NAME: string;
        SAVE_COMMAND_ID: string;
        DELETE_COMMAND_ID: string;
        EDIT_COMMAND_ID: string;
        NEW_COMMAND_ID: string;
        REFRESH_COMMAND_ID: string;
        CLEAR_CHANGES_COMMAND_ID: string;
        POWERAPPS_DATASET_MAX_SELECTED_RECORDS: number;
        CUSTOM_COLUMN_NAME_SUFFIX: string;
        PLATFORM_COMMAND_IDS: string[];
        NATIVE_COMMAND_IDS: string[];
        NATIVE_COMMAND_IDS_SET: Set<string>;
        PLATFORM_COMMAND_IDS_SET: Set<string>;
    };
    constructor(args: any);
    abstract onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult>;
    /** Deletes the records from wherever the provider keeps them; deleteRecords calls it. */
    abstract onRecordsDelete(recordIds: string[]): Promise<{ success: boolean; results: IRecordDeleteOperationResult[] }>;
    abstract onIsRecordActive(recordId: string): boolean;
    abstract onOpenDatasetItem(entityReference: ComponentFramework.EntityReference, context?: IOpenDatasetItemContext): void;
    abstract getDataAsync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): Promise<IRetrievedData | Error>;
    abstract getDataSync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): IRetrievedData | Error;
}

declare class MemoryDataProvider extends DataProvider implements IMemoryProvider {
    constructor(options: IMemoryDataProviderOptions);
    setDataSource(dataSource: IRawRecord[] | string): void;
    getDataSource(): IRawRecord[];
    getDataSourceIndex(recordId: string): number | undefined;
    getMetadata(): IMemoryProviderEntityMetadata;
    setMetadata(metadata: IMemoryProviderEntityMetadata): void;
    /** Succeeds for every dirty field. */
    onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult>;
    /** Removes the records from the data source. */
    onRecordsDelete(recordIds: string[]): Promise<{ success: boolean; results: IRecordDeleteOperationResult[] }>;
    onIsRecordActive(recordId: string): boolean;
    onOpenDatasetItem(entityReference: ComponentFramework.EntityReference): void;
    /** None: available columns come from hooks.availableColumns. */
    onGetAvailableColumns(): Promise<IColumn[]>;
    getDataAsync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): Promise<IRetrievedData>;
    getDataSync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): IRetrievedData;
}

/** Records of a Dataverse table, read through FetchXML. */
declare class FetchXmlDataProvider {
    constructor(options: { fetchXml: string; formatting?: IFormatting });
}
interface FetchXmlDataProvider extends IDataProvider { }

/** The example's provider, loaded with the dataset the example names. */
declare const provider: IDataProvider;

/** Works out a provider's totals in a provider of its own, as the grid's total row does. */
declare class TotalRow {
    constructor(provider: IDataProvider);
    /** Null while there are no aggregations or no records, or while the totals load. */
    getTotalRowRecord(): IRecord | null;
    addAggregation(columnName: string, aggregationFunction: AggregationFunction): void;
    removeAggregation(alias: string): void;
    /** The provider the totals are loaded into. */
    getDataProvider(): IDataProvider;
    refresh(): Promise<IRecord[]>;
    destroy(): void;
}

/** A new, unloaded provider over the 30 deals of a sales pipeline. */
declare function createDealsProvider(): MemoryDataProvider;
/** A script an isolated frame loads, in order: a URL, or a module. */
type IsolatedFrameScript = string | { src: string; type: 'module' };
interface IIsolatedComponentParameters {
    /** What the frame loads, in order; pass it when the content is in a script of its own. */
    scripts?: IsolatedFrameScript[];
    /** Called with the frame's window before its scripts load. */
    prepareWindow?: (frameWindow: Window) => void;
}
/** The frame's own settings; every other prop goes to the content. */
type IIsolatedComponentProps = { frame?: { className?: string; title?: string; height?: string } };
/** The component the page renders: an iframe that loads options.scripts and renders what they registered under key. */
declare function createIsolatedHost<TProps extends object>(key: string, options?: IIsolatedComponentParameters): React.ComponentType<TProps & IIsolatedComponentProps>;
/** Registers what frames render under key; outside a frame it does nothing. */
declare function defineIsolatedContent<TProps extends object>(key: string, Content: React.ComponentType<TProps>): void;
/** Both sides from one bundle: the host on the page, the registered content in a frame. */
declare function createIsolatedComponent<TProps extends object>(key: string, Content: React.ComponentType<TProps>, options?: IIsolatedComponentParameters): React.ComponentType<TProps & IIsolatedComponentProps>;
/** What an isolated frame loads to run this example: the docs' bundle, then the example's own code. */
declare const SANDBOX_FRAME_SCRIPTS: IsolatedFrameScript[];
/** The 30 deals of the sales pipeline, as raw records. */
declare const DEAL_ROWS: IRawRecord[];
/** The columns of the deals. */
declare const DEAL_COLUMNS: IColumn[];
/** The deals' other columns: email, phone, website, nextstep, discount, lastcontact, language, timezone, contract, logo, notes. */
declare const DEAL_DETAIL_COLUMNS: IColumn[];
/** The id attribute of the deals. */
declare const DEAL_PRIMARY_ID: string;
/** A new, unloaded provider over a support desk's 36 tickets. */
declare function createTicketsProvider(): MemoryDataProvider;
/** A new, unloaded provider over a product launch's checklist of 6 items: name, completed, stackrank, priority, owner, duedate and estimate, a duration in minutes that is totalled. */
declare function createLaunchPlanProvider(): MemoryDataProvider;

interface Sorting {
    /** Sorts the provider by one column from its next refresh. */
    getColumnSorting(columnName: string): {
        setSortValue(direction: ComponentFramework.PropertyHelper.DataSetApi.Types.SortDirection, multiSort?: boolean): void;
        clear(): void;
    };
}

interface Condition extends IEventEmitter<{ onOperatorChanged: (operator: IOperator['Value']) => void; onValueChanged: (value: any) => void; onError: (errorMessage: string) => void }> {
    getId(): string;
    isAppliedToDataset(): boolean;
    setOperator(operator: IOperator['Value']): void;
    getOperator(decorate?: boolean): IOperator['Value'];
    getColumn(): IColumn;
    getValue(decorate?: boolean): any;
    setValue(value: any): void;
    getControlValue(): any;
    getMetadata(): any;
    isValueLoading(): boolean;
    getBindings(): { [key: string]: any };
    getValidationResult(): IFieldValidationResult[];
    setIsValueRequired(isRequired: boolean): void;
    getDataType(): DataType | null;
}

interface ColumnFilter {
    isAppliedToDataset(): boolean;
    getCondition(id: string): Condition | undefined;
    getConditions(): Condition[];
    addCondition(): Condition;
    clear(): void;
    getExpressionConditions(): ComponentFramework.PropertyHelper.DataSetApi.ConditionExpression[];
}

interface Filtering {
    getColumnFilter(columnName: string): ColumnFilter;
    getColumnFilters(): ColumnFilter[];
    removeColumnFilter(columnName: string): void;
    /** False where a condition is not valid. */
    getFilterExpression(filterOperator: ComponentFramework.PropertyHelper.DataSetApi.Types.FilterOperator): ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | false;
}

/** Fluent's theme with this package's additions. */
type ITheme = import('@fluentui/react').ITheme & { effects: import('@fluentui/react').IEffects & { underlined?: boolean } };

/** The three colours a theme is generated from. */
interface IThemeColors {
    primary: string;
    background: string;
    text: string;
}

/** An edit over a built theme; the same key has to mean the same edit. */
interface IThemeEdit {
    key: string;
    edit: (theme: ITheme) => void;
}

/** A built theme whose colours are the seed, the three colours, or a Fluent v9 theme. */
type IThemeBuilderSource = { theme: ITheme } | { colors: IThemeColors } | { fluentDesignLanguage: any };

/** Builds a theme from three colours and the edits over the result. */
interface ThemeBuilder {
    /** Changing one regenerates the whole palette. */
    readonly colors: IThemeColors;
    /** Tints the background and text by a hue, so they read in a light theme and a dark one; a solid tint's primary is its text. */
    tint(hue: string, strength?: ITintStrength): void;
    /** The same key has to mean the same edit. */
    edit(key: string, edit: (theme: ITheme) => void): void;
    getTheme(): ITheme;
}

/** A wash behind the theme's text, a fill with text of its own, or the hue under black or white text. */
type ITintStrength = 'subtle' | 'strong' | 'solid';

interface ITintColors {
    background: string;
    border: string;
    text: string;
}

/** A hue as a surface that sits right in the theme it lands in, light or dark. */
declare function getTintColors(hue: string, theme: ITheme, strength?: ITintStrength): ITintColors;

type IThemeProviderProps = React.HTMLAttributes<HTMLDivElement> & {
    /** The theme above, or the default theme, where left out. */
    theme?: import('@fluentui/react').ITheme;
    /** Whether the element itself is painted in the theme. */
    applyTo?: 'element' | 'none';
    children?: React.ReactNode;
};

/** An element that draws everything inside it in a theme. */
declare const ThemeProvider: (props: IThemeProviderProps & React.RefAttributes<HTMLDivElement>) => JSX.Element | null;

/** The application's theme, which dialogs, menus and other surfaces are drawn in. */
declare const AppThemeProvider: (props: IThemeProviderProps & React.RefAttributes<HTMLDivElement>) => JSX.Element | null;

/** The theme of the nearest provider above; throws outside an AppThemeProvider. */
declare const useTheme: () => ITheme;
/** A Fluent button's menu as a Base Controls surface, drawn in the app theme. */
declare function useSurfaceMenuProps<TMenu extends IContextualMenuProps | undefined>(menuProps: TMenu): TMenu;

/** Fluent's callout, drawn in the application theme. */
declare const Callout: (props: import('@fluentui/react').ICalloutProps & { children?: React.ReactNode }) => JSX.Element;

/** The theme dialogs, menus and other surfaces are drawn in; throws outside an AppThemeProvider. */
declare function useAppTheme(): ITheme;

/** The theme a ThemeBuilder builds, kept while the colours and the edit's key stay the same. */
declare function useThemeBuilder(source: IThemeBuilderSource, options?: IUseThemeBuilderParameters): ITheme;

interface IUseThemeBuilderParameters {
    /** A hue the background and text are tinted by, as ThemeBuilder.tint does. */
    tint?: { hue: string; strength?: ITintStrength };
    /** One edit over the result; the same key has to mean the same edit. */
    edit?: IThemeEdit;
}

/** A builder starting from a theme, three colours or a Fluent v9 theme; Fluent's defaults where left out. */
declare function createThemeBuilder(source?: IThemeBuilderSource): ThemeBuilder;

/** White or black text for a fill you cannot change, white wherever it reaches 4.5:1. */
declare function getTextColorForBackground(backgroundColor: string): string;

/** color mixed into base: a weight of 0 is base, 1 is color. */
declare function mixColors(color: string, base: string, weight: number): string;


type IAlignment = 'left' | 'center' | 'right';

interface IParameters {
    [key: string]: any;
}

/** A component's strings: label keys and their English defaults. */
interface ILabelSet {
    readonly defaults: { [key: string]: string };
}

/** The strings of one label set, as the nearest LabelsProvider gives them. */
interface ILabels {
    get(key: string, variables?: { [name: string]: string | number }): string;
}

/** Resolves strings from label sets. */
interface ILabelsService {
    getLabels(set: ILabelSet): ILabels;
}

/** Finds the services of one mount by name. */
interface IServiceLocator<TMap extends object> {
    /** Throws while nothing is provided under key. */
    get<TKey extends keyof TMap>(key: TKey): TMap[TKey];
    /** Undefined while nothing is provided under key. */
    find<TKey extends keyof TMap>(key: TKey): TMap[TKey] | undefined;
    has(key: keyof TMap): boolean;
    /** Runs effect with the service now if it is there, and again for every later one; what it returns runs when that service goes. */
    observe<TKey extends keyof TMap>(key: TKey, effect: (service: TMap[TKey]) => void | (() => void)): () => void;
}

/** Holds the services of one mount, and ends them all with it. */
interface IServiceRegistry<TMap extends object> extends IServiceLocator<TMap> {
    /** Provides service under key, ending what was there; returns the remover of this one only. */
    provide<TKey extends keyof TMap>(key: TKey, service: TMap[TKey], parameters?: { onDestroy?: (service: TMap[TKey]) => void }): () => void;
    destroy(): void;
}

/** An AG Grid row. */
interface IRowNode<TData = any> {
    id: string | undefined;
    data: TData | undefined;
    displayed: boolean;
    rowPinned: 'top' | 'bottom' | null | undefined;
    selectable: boolean;
    rowHeight: number | null | undefined;
    rowTop: number | null;
    group: boolean | undefined;
    firstChild: boolean;
    lastChild: boolean;
    childIndex: number;
    level: number;
    uiLevel: number;
    parent: IRowNode<TData> | null;
    stub: boolean;
    failedLoad: boolean;
    rowIndex: number | null;
    master: boolean;
    detail: boolean;
    field: string | null;
    key: string | null;
    expanded: boolean;
    allChildrenCount: number | null;
    childrenAfterGroup: IRowNode<TData>[] | null;
    footer: boolean;
    setSelected(newValue: boolean, clearSelection?: boolean, source?: string): void;
    isSelected(): boolean | undefined;
    isRowPinned(): boolean;
    isExpandable(): boolean;
    setExpanded(expanded: boolean, sourceEvent?: MouseEvent | KeyboardEvent, forceSync?: boolean): void;
    isFullWidthCell(): boolean;
    isHovered(): boolean;
    addEventListener(eventType: 'rowSelected' | 'selectableChanged' | 'displayedChanged' | 'dataChanged' | 'cellChanged' | 'masterChanged' | 'heightChanged' | 'topChanged' | 'groupChanged' | 'allChildrenCountChanged' | 'firstChildChanged' | 'lastChildChanged' | 'childIndexChanged' | 'rowIndexChanged' | 'expandedChanged' | 'hasChildrenChanged' | 'uiLevelChanged' | 'rowHighlightChanged' | 'mouseEnter' | 'mouseLeave' | 'draggingChanged', listener: Function): void;
    removeEventListener(eventType: 'rowSelected' | 'selectableChanged' | 'displayedChanged' | 'dataChanged' | 'cellChanged' | 'masterChanged' | 'heightChanged' | 'topChanged' | 'groupChanged' | 'allChildrenCountChanged' | 'firstChildChanged' | 'lastChildChanged' | 'childIndexChanged' | 'rowIndexChanged' | 'expandedChanged' | 'hasChildrenChanged' | 'uiLevelChanged' | 'rowHighlightChanged' | 'mouseEnter' | 'mouseLeave' | 'draggingChanged', listener: Function): void;
    depthFirstSearch(callback: (rowNode: IRowNode<TData>) => void): void;
    setRowHeight(rowHeight: number | undefined | null, estimated?: boolean): void;
    setData(data: TData): void;
    updateData(data: TData): void;
    setDataValue(colKey: string | Column, newValue: any, eventSource?: string): boolean;
    getRoute(): string[] | undefined;
}

/** An AG Grid column. */
interface Column {
    getColId(): string;
    getId(): string;
    getColDef(): IGridColDef;
    getUserProvidedColDef(): IGridColDef | null;
    getActualWidth(): number;
    getMinWidth(): number | null | undefined;
    getMaxWidth(): number | null | undefined;
    getFlex(): number;
    getLeft(): number | null;
    getPinned(): 'left' | 'right' | boolean | null | undefined;
    getSort(): 'asc' | 'desc' | null | undefined;
    getSortIndex(): number | null | undefined;
    isVisible(): boolean;
    isPinned(): boolean;
    isPinnedLeft(): boolean;
    isPinnedRight(): boolean;
    isResizable(): boolean;
    isSortable(): boolean;
    isAutoHeight(): boolean;
}

interface ColumnState {
    colId: string;
    width?: number;
    hide?: boolean;
    pinned?: 'left' | 'right' | boolean | null;
    sort?: 'asc' | 'desc' | null;
    sortIndex?: number | null;
    flex?: number;
}

interface ApplyColumnStateParams {
    state?: ColumnState[];
    applyOrder?: boolean;
    defaultState?: Omit<ColumnState, 'colId'>;
}

interface CellPosition {
    rowIndex: number;
    rowPinned: 'top' | 'bottom' | null | undefined;
    column: Column;
}

interface CellRange {
    id?: string;
    startRow?: { rowIndex: number; rowPinned: 'top' | 'bottom' | null | undefined };
    endRow?: { rowIndex: number; rowPinned: 'top' | 'bottom' | null | undefined };
    columns: Column[];
    startColumn: Column;
}

/** AG Grid's state, such as column order, widths and sorting. */
interface GridState {
    aggregation?: { aggregationModel: { colId: string; aggFunc: string }[] };
    columnGroup?: { openColumnGroupIds: string[] };
    columnOrder?: { orderedColIds: string[] };
    columnPinning?: { leftColIds: string[]; rightColIds: string[] };
    columnSizing?: { columnSizingModel: { colId: string; width?: number; flex?: number }[] };
    columnVisibility?: { hiddenColIds: string[] };
    filter?: { filterModel?: any; advancedFilterModel?: any };
    focusedCell?: { colId: string; rowIndex: number; rowPinned: 'top' | 'bottom' | null | undefined };
    pagination?: { page?: number; pageSize?: number };
    pivot?: { pivotMode: boolean; pivotColIds: string[] };
    rangeSelection?: { cellRanges: any[] };
    rowGroup?: { groupColIds: string[] };
    rowGroupExpansion?: { expandedRowGroupIds: string[] };
    rowSelection?: string[] | any;
    scroll?: { top: number; left: number };
    sideBar?: any;
    sort?: { sortModel: { colId: string; sort: 'asc' | 'desc' }[] };
}

/** AG Grid's own api, a last resort beside the grid's hooks. */
interface GridApi {
    getGridId(): string;
    /** Loads again the server-side rows that failed to load. */
    retryServerSideLoads(): void;
    isDestroyed(): boolean;
    getGridOption(key: string): any;
    setGridOption(key: string, value: any): void;
    updateGridOptions(options: GridOptions<IRecord>): void;
    addEventListener(eventType: string, listener: (event: any) => void): void;
    removeEventListener(eventType: string, listener: (event: any) => void): void;
    getRowNode(id: string): IRowNode<IRecord> | undefined;
    getDisplayedRowAtIndex(index: number): IRowNode<IRecord> | undefined;
    getDisplayedRowCount(): number;
    getFirstDisplayedRowIndex(): number;
    getLastDisplayedRowIndex(): number;
    getPinnedBottomRow(index: number): IRowNode<IRecord> | undefined;
    getPinnedBottomRowCount(): number;
    forEachNode(callback: (rowNode: IRowNode<IRecord>, index: number) => void): void;
    forEachNodeAfterFilterAndSort(callback: (rowNode: IRowNode<IRecord>, index: number) => void): void;
    getSelectedNodes(): IRowNode<IRecord>[];
    getSelectedRows(): IRecord[];
    getColumn(key: string | Column): Column | null;
    getColumns(): Column[] | null;
    getAllDisplayedColumns(): Column[];
    getColumnDefs(): IGridColDef[] | undefined;
    getColumnState(): ColumnState[];
    applyColumnState(params: ApplyColumnStateParams): boolean;
    resetColumnState(): void;
    setColumnsVisible(keys: (string | Column)[], visible: boolean): void;
    setColumnsPinned(keys: (string | Column)[], pinned: 'left' | 'right' | boolean | null): void;
    setColumnWidths(columnWidths: { key: string | Column; newWidth: number }[], finished?: boolean): void;
    moveColumns(columnsToMoveKeys: (string | Column)[], toIndex: number): void;
    autoSizeColumns(keys: (string | Column)[], skipHeader?: boolean): void;
    autoSizeAllColumns(skipHeader?: boolean): void;
    sizeColumnsToFit(params?: { defaultMinWidth?: number; defaultMaxWidth?: number }): void;
    ensureIndexVisible(index: number, position?: 'top' | 'bottom' | 'middle' | null): void;
    ensureNodeVisible(node: IRowNode<IRecord>, position?: 'top' | 'bottom' | 'middle' | null): void;
    ensureColumnVisible(key: string | Column, position?: 'auto' | 'start' | 'middle' | 'end'): void;
    getFocusedCell(): CellPosition | null;
    setFocusedCell(rowIndex: number, colKey: string | Column, rowPinned?: 'top' | 'bottom' | null): void;
    clearFocusedCell(): void;
    refreshCells(params?: { rowNodes?: IRowNode<IRecord>[]; columns?: (string | Column)[]; force?: boolean; suppressFlash?: boolean }): void;
    redrawRows(params?: { rowNodes?: IRowNode<IRecord>[] }): void;
    refreshHeader(): void;
    flashCells(params?: { rowNodes?: IRowNode<IRecord>[]; columns?: (string | Column)[]; flashDuration?: number; fadeDuration?: number }): void;
    onRowHeightChanged(): void;
    resetRowHeights(): void;
    getState(): GridState;
    startEditingCell(params: { rowIndex: number; colKey: string | Column; rowPinned?: 'top' | 'bottom' | null; key?: string }): void;
    stopEditing(cancel?: boolean): void;
    getEditingCells(): { rowIndex: number; rowPinned: 'top' | 'bottom' | null | undefined; colId: string }[];
    getCellRanges(): CellRange[] | null;
    addCellRange(params: { rowStartIndex: number | null; rowEndIndex: number | null; columnStart?: string | Column; columnEnd?: string | Column; columns?: (string | Column)[] }): void;
    clearCellSelection(): void;
    copyToClipboard(params?: { includeHeaders?: boolean; includeGroupHeaders?: boolean }): void;
    copySelectedRangeToClipboard(params?: { includeHeaders?: boolean; includeGroupHeaders?: boolean }): void;
    expandAll(): void;
    collapseAll(): void;
    getVerticalPixelRange(): { top: number; bottom: number };
    getHorizontalPixelRange(): { left: number; right: number };
}

interface ICellRendererParams<TData = any, TValue = any> {
    value: TValue | null | undefined;
    valueFormatted: string | null | undefined;
    fullWidth?: boolean;
    pinned?: 'left' | 'right' | null;
    data: TData | undefined;
    node: IRowNode<TData>;
    rowIndex: number;
    colDef?: IGridColDef;
    column?: Column;
    eGridCell: HTMLElement;
    eParentOfValue: HTMLElement;
    getValue?: () => any;
    setValue?: (value: any) => void;
    formatValue?: (value: any) => any;
    refreshCell?: () => void;
    registerRowDragger: (rowDraggerElement: HTMLElement, dragStartPixels?: number, value?: string, suppressVisibilityChange?: boolean) => void;
    setTooltip: (value: string, shouldDisplayTooltip?: () => boolean) => void;
    api: GridApi;
    context: any;
}

interface ILoadingCellRendererParams<TData = any> extends ICellRendererParams<TData> {}

interface ValueGetterParams<TData = any> {
    data: TData | undefined;
    node: IRowNode<TData> | null;
    colDef: IGridColDef;
    column: Column;
    getValue: (field: string) => any;
    api: GridApi;
    context: any;
}

interface ValueFormatterParams<TData = any, TValue = any> {
    value: TValue | null | undefined;
    data: TData | undefined;
    node: IRowNode<TData> | null;
    colDef: IGridColDef;
    column: Column;
    api: GridApi;
    context: any;
}

interface CellClassParams<TData = any, TValue = any> {
    value: TValue | null | undefined;
    data: TData | undefined;
    node: IRowNode<TData>;
    colDef: IGridColDef;
    column: Column;
    rowIndex: number;
    api: GridApi;
    context: any;
}

interface EditableCallbackParams<TData = any> {
    data: TData | undefined;
    node: IRowNode<TData>;
    colDef: IGridColDef;
    column: Column;
    api: GridApi;
    context: any;
}

interface SuppressKeyboardEventParams<TData = any> {
    event: KeyboardEvent;
    editing: boolean;
    data: TData | undefined;
    node: IRowNode<TData>;
    colDef: IGridColDef;
    column: Column;
    api: GridApi;
    context: any;
}

interface ITooltipParams<TData = any> {
    location: string;
    value?: any;
    valueFormatted?: string | null;
    data?: TData;
    node?: IRowNode<TData>;
    colDef?: IGridColDef | null;
    column?: Column;
    rowIndex?: number;
    api: GridApi;
    context: any;
}

interface CellEvent<TData = any, TValue = any> {
    type: string;
    data: TData | undefined;
    node: IRowNode<TData>;
    value: TValue | null | undefined;
    column: Column;
    colDef: IGridColDef;
    rowIndex: number | null;
    rowPinned: 'top' | 'bottom' | null | undefined;
    event?: Event | null;
    api: GridApi;
    context: any;
}

interface CellRendererSelectorResult {
    component?: any;
    params?: any;
}

interface RowClassParams<TData = any> {
    data: TData | undefined;
    node: IRowNode<TData>;
    rowIndex: number;
    api: GridApi;
    context: any;
}

interface RowHeightParams<TData = any> {
    data: TData | undefined;
    node: IRowNode<TData>;
    api: GridApi;
    context: any;
}

interface ProcessCellForExportParams<TData = any> {
    value: any;
    accumulatedRowIndex?: number;
    node?: IRowNode<TData> | null;
    column: Column;
    type: string;
    formatValue: (value: any) => string;
    parseValue: (value: string) => any;
    api: GridApi;
    context: any;
}

interface ProcessHeaderForExportParams {
    column: Column;
    api: GridApi;
    context: any;
}

interface ProcessGroupHeaderForExportParams {
    columnGroup: any;
    api: GridApi;
    context: any;
}

interface ProcessDataFromClipboardParams {
    data: string[][];
    api: GridApi;
    context: any;
}

interface SendToClipboardParams {
    data: string;
}

/** AG Grid's options, as an option hook sets them. */
interface GridOptions<TData = any> {
    columnDefs?: IGridColDef[] | null;
    defaultColDef?: Partial<IGridColDef>;
    rowHeight?: number;
    getRowHeight?: (params: RowHeightParams<TData>) => number | undefined | null;
    headerHeight?: number;
    rowClassRules?: { [cssClassName: string]: ((params: RowClassParams<TData>) => boolean) | string };
    getRowClass?: (params: RowClassParams<TData>) => string | string[] | undefined;
    getRowStyle?: (params: RowClassParams<TData>) => { [cssProperty: string]: string | number } | undefined;
    rowSelection?: { mode: 'singleRow' | 'multiRow'; checkboxes?: boolean; headerCheckbox?: boolean; enableClickSelection?: boolean | 'enableDeselection' | 'enableSelection'; copySelectedRows?: boolean };
    animateRows?: boolean;
    enableCellTextSelection?: boolean;
    ensureDomOrder?: boolean;
    suppressCellFocus?: boolean;
    enterNavigatesVertically?: boolean;
    enterNavigatesVerticallyAfterEdit?: boolean;
    singleClickEdit?: boolean;
    stopEditingWhenCellsLoseFocus?: boolean;
    enableBrowserTooltips?: boolean;
    tooltipShowDelay?: number;
    tooltipHideDelay?: number;
    suppressMovableColumns?: boolean;
    suppressDragLeaveHidesColumns?: boolean;
    pinnedTopRowData?: any[];
    pinnedBottomRowData?: any[];
    cellSelection?: boolean | IGridCellSelectionOptions;
    activeOverlay?: any;
    suppressOverlays?: ('loading' | 'noRows' | 'noMatchingRows' | 'exporting')[];
    theme?: AgGridTheme | 'legacy';
    domLayout?: 'normal' | 'autoHeight' | 'print';
    rowBuffer?: number;
    context?: any;
    onCellClicked?: (event: CellEvent<TData>) => void;
    onCellDoubleClicked?: (event: CellEvent<TData>) => void;
    onRowClicked?: (event: any) => void;
    onRowDoubleClicked?: (event: any) => void;
    onSelectionChanged?: (event: any) => void;
    onFirstDataRendered?: (event: any) => void;
    onModelUpdated?: (event: any) => void;
    [option: string]: any;
}

/** AG Grid's column definition with the grid's own settings. */
interface IGridColDef {
    colId?: string;
    type?: string | string[];
    headerName?: string;
    headerTooltip?: string;
    headerClass?: string | string[] | ((params: any) => string | string[] | undefined);
    /** Defaults to Grid.ColumnHeader.Renderer. */
    headerComponent?: (props: IColumnHeaderParams) => JSX.Element | null;
    /** Grid.ColumnHeader.Renderer reads theme and components from it. */
    headerComponentParams?: IGridColumnHeaderRendererParameters & { [param: string]: any };
    /** Defaults to the grid's cell bound to the column, or Grid.Cell.EmptyRenderer for an added column. */
    cellRenderer?: (props: IGridCellParams) => JSX.Element | null;
    /** The grid's cell renderers read theme and components from it. */
    cellRendererParams?: { theme?: ITheme; components?: IGridCellRendererComponents | IChecklistCompletionCellComponents | IChecklistNameCellComponents | ITaskGridTreeCellComponents | ITaskGridPercentCompleteCellComponents } & { [param: string]: any };
    cellRendererSelector?: (params: ICellRendererParams<IRecord>) => CellRendererSelectorResult | undefined;
    cellEditor?: any;
    cellEditorParams?: any;
    /** Draws the editor in a popup over the cell. */
    cellEditorPopup?: boolean;
    cellClass?: string | string[] | ((params: CellClassParams<IRecord>) => string | string[] | null | undefined);
    cellClassRules?: { [cssClassName: string]: ((params: CellClassParams<IRecord>) => boolean) | string };
    cellStyle?: { [cssProperty: string]: string | number } | ((params: CellClassParams<IRecord>) => { [cssProperty: string]: string | number } | null | undefined);
    editable?: boolean | ((params: EditableCallbackParams<IRecord>) => boolean);
    singleClickEdit?: boolean;
    valueGetter?: string | ((params: ValueGetterParams<IRecord>) => any);
    valueFormatter?: string | ((params: ValueFormatterParams<IRecord>) => string);
    equals?: (valueA: any, valueB: any) => boolean;
    comparator?: (valueA: any, valueB: any, nodeA: IRowNode<IRecord>, nodeB: IRowNode<IRecord>, isDescending: boolean) => number;
    tooltipValueGetter?: (params: ITooltipParams<IRecord>) => string | any;
    /** Set by the sorting module from the provider column's disableSorting. */
    sortable?: boolean;
    sort?: 'asc' | 'desc' | null;
    filter?: any;
    resizable?: boolean;
    width?: number;
    initialWidth?: number;
    minWidth?: number;
    maxWidth?: number;
    flex?: number;
    initialFlex?: number;
    hide?: boolean;
    initialHide?: boolean;
    pinned?: boolean | 'left' | 'right' | null;
    initialPinned?: boolean | 'left' | 'right';
    lockPinned?: boolean;
    lockPosition?: boolean | 'left' | 'right';
    lockVisible?: boolean;
    suppressMovable?: boolean;
    suppressSizeToFit?: boolean;
    suppressAutoSize?: boolean;
    suppressNavigable?: boolean | ((params: any) => boolean);
    suppressKeyboardEvent?: (params: SuppressKeyboardEventParams<IRecord>) => boolean;
    suppressHeaderKeyboardEvent?: (params: any) => boolean;
    suppressHeaderMenuButton?: boolean;
    /** Also draws the grip a row is dragged taller by. */
    autoHeight?: boolean;
    autoHeaderHeight?: boolean;
    wrapText?: boolean;
    wrapHeaderText?: boolean;
    colSpan?: (params: any) => number;
    rowSpan?: (params: any) => number;
    enableCellChangeFlash?: boolean;
    onCellClicked?: (event: CellEvent<IRecord>) => void;
    onCellDoubleClicked?: (event: CellEvent<IRecord>) => void;
    onCellContextMenu?: (event: CellEvent<IRecord>) => void;
    /** What the grid's cells and header read about this column, and your own options beside them. */
    context?: IGridColumnContext;
}

interface IGridCellLoading {
    isLoading: boolean;
}

/** What a cell offers to do, as the hooks leave it. */
interface IGridCellCommands {
    /** What the command bar draws. */
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands: IUiCommand[];
}

interface IGridLock {
    isLocked: boolean;
}

type IGridLockLevel = 'column' | 'row' | 'cell';

interface IGridColumnLockParameters {
    columnName: string;
}

interface IGridRowLockParameters {
    record: IRecord;
}

interface IGridCellLockParameters {
    record: IRecord;
    columnName: string;
}

interface IGridColumnContext {
    alignment?: IAlignment;
    /** Whether the value is drawn as a link to the record. */
    isPrimary?: boolean;
    /** Whether the header draws the required marker. */
    isRequired?: boolean;
    /** Unsaved width a module adds for what it draws. */
    widthOffset?: number;
    /** Whether the cell takes input in place without opening an editor. */
    oneClickEdit?: boolean;
    /** Whether the grip a row is dragged taller by is drawn in this column's cells. */
    isRowResizable?: boolean;
    /** The controls the column's cells are drawn and edited with, before \`cells.hooks.control\`. */
    control?: {
        /** Handed to the control in every cell of the column. */
        parameters?: IParameters;
        /** While a cell only shows its value. */
        renderer?: { name?: string; parameters?: IParameters };
        /** While a cell is being edited. */
        editor?: { name?: string; parameters?: IParameters };
    };
    /** Your own options for the column, read back with \`getColumnContext\`. */
    [key: string]: unknown;
}

/** The settings a column definition carries in its \`context\`. */
declare function getColumnContext(colDef: IGridColDef | null | undefined): IGridColumnContext;

/** Something a module draws in a column header beside its name. */
interface IColumnHeaderAdornment {
    key: string;
    placement: 'prefix' | 'suffix';
    /** Named in parentheses in the header's tooltip. */
    title?: string;
    onRender?: () => JSX.Element | null;
}

/** What a module contributes to a column's menu, under a heading of its own. */
interface IColumnMenuSection {
    key: string;
    /** What the section is called. */
    title: string;
    commands: IUiCommand[];
}

interface IColumnHeaderEvents {
    onMenuVisibilityChanged: (isOpen: boolean) => void;
}

interface IHeaderTheme {
    /** Sets the seed the header's theme is worked out from. */
    setSeed(seed: ITheme | undefined): void;
    get(): ITheme;
}

/** The column a header is drawn for. */
interface IColumnHeader {
    readonly events: IEventEmitter<IColumnHeaderEvents>;
    getTheme(): IHeaderTheme;
    openMenu(): void;
    closeMenu(): void;
    getColDef(): IGridColDef;
    /** The provider's column, if there is one. */
    getColumn(): IColumn | undefined;
    getContext(): IGridColumnContext;
    getAlignment(): IAlignment;
    isRequired(): boolean;
    getName(): string;
    /** The name, with the adornments' titles in parentheses. */
    getTitle(): string;
    getAdornments(placement?: 'prefix' | 'suffix'): IColumnHeaderAdornment[];
    getMenuItems(): IContextualMenuItem[];
    /** The element AG Grid draws the header in. */
    getElement(): HTMLElement | undefined;
}

type GridColumnMenuSectionsHook = (sections: IColumnMenuSection[], header: IColumnHeader) => void;
type GridColumnHeaderThemeHook = (builder: ThemeBuilder, header: IColumnHeader) => void;
type GridColumnHeaderAdornmentsHook = (adornments: IColumnHeaderAdornment[], header: IColumnHeader) => void;


interface IColumnHeaders {
    /** Redraws every header, for state their columns do not hold. */
    render(): void;
    readonly hooks: {
        /** The built-in modules add their sections at GRID_MODULE_PRIORITY. */
        readonly menuSections: IHookPoint<GridColumnMenuSectionsHook>;
        readonly adornments: IHookPoint<GridColumnHeaderAdornmentsHook>;
        readonly theme: IHookPoint<GridColumnHeaderThemeHook>;
    };
}

type GridColumnDefinitionsHook = (columnDefs: IGridColDef[]) => void;

interface IColumnsEvents {
    /** Fired whether or not the record then opens. */
    onCellDoubleClicked: (record: IRecord, columnName: string) => void;
    /** Fired when the user resizes or moves a column. */
    onColumnsChanged: (columns: IColumn[]) => void;
}

interface IColumns {
    readonly events: IEventSubscriber<IColumnsEvents>;
    readonly headers: IColumnHeaders;
    readonly hooks: {
        /** Runs on every column build and on every load of the provider. */
        readonly definitions: IHookPoint<GridColumnDefinitionsHook>;
    };
    /** Makes a column bound to no provider column, with the grid's defaults; \`colDef\` wins. */
    createUnboundColDef(colDef: IGridColDef & { colId: string }): IGridColDef;
    /** Applies to every column, including those a consumer's hooks add, and keeps each column's own check. */
    addMouseEventSuppressor(isSuppressed: GridMouseEventSuppressor): () => void;
}

/** Whether AG Grid leaves a mouse event in a cell to the cell. */
type GridMouseEventSuppressor = (params: { event: MouseEvent; node: { data?: IRecord }; column?: any; api: GridApi }) => boolean;

type GridCellRow = 'record' | 'group' | 'total';

/** Which cell a hook is running for. */
interface IGridCellHookParameters {
    record: IRecord;
    columnName: string;
    row: GridCellRow;
    /** What the cell shows: the record's value, a group's value or an aggregate; undefined where the row shows none. */
    readonly value: unknown;
    /** That value as the cell's column formats it; undefined where the row shows none. */
    readonly formattedValue: string | undefined;
}

interface IGridControlHookParameters extends IGridCellHookParameters {
    /** Whether the cell draws a control the user types in. */
    takesInput: boolean;
}

/** What a cell is drawn or edited with. */
interface IGridCellControl {
    /** The PCF; the grid's own value renderer unless something names another. */
    name: string;
    /** What the control is handed, by parameter name. */
    parameters: IParameters;
}
type GridControlHook = (result: { control: IGridCellControl }, params: IGridControlHookParameters) => void;
type GridCellThemeHook = (builder: ThemeBuilder, params: IGridCellHookParameters) => void;
type GridCellCommandsHook = (result: IGridCellCommands, params: IGridCellHookParameters) => void;
type GridCellLoadingHook = (result: IGridCellLoading, params: IGridCellHookParameters) => void;

interface ICellsEvents {
    onFocusedCellChanged: (record: IRecord | undefined, columnName: string | undefined) => void;
}

interface IGridEditedCell {
    recordId: string;
    columnName: string;
}

interface IEditingEvents {
    onEditedCellChanged: (previous: IGridEditedCell | undefined, next: IGridEditedCell | undefined) => void;
}

/** Which cell the user is editing. */
interface IEditing {
    readonly events: IEventEmitter<IEditingEvents>;
    /** Whether a column, a row or a cell is locked. */
    readonly locks: ILocks;
    isEditing(record: IRecord, columnName: string): boolean;
    /** Counts an editor from the moment it is drawn. */
    isBeingEdited(cell: ICell): boolean;
    isEditorAvailable(record: IRecord | undefined, colDef: IGridColDef): boolean;
    start(cell: ICell): void;
    /** Ends the edit, giving the focus back to the cell. */
    finish(cell: ICell): void;
    /** Whether an edit saves its record straight away. */
    isAutoSaveEnabled(): boolean;
}

interface ICellEvents {
    onRenderRequested: () => void;
}

interface ICellTheme {
    /** Sets the seed the cell's theme is worked out from. */
    setSeed(seed: ITheme | undefined): void;
    get(): ITheme;
}

/** Hands out the fields of the grid's records. */
interface IFields {
    /** The same instance for as long as the record lives. */
    get(record: IRecord, columnName: string): IGridField;
}

/** One column of one record. */
interface IGridField {
    getRecord(): IRecord;
    getColumnName(): string;
    getColumn(): IColumn;
    getValue(): any;
    /** Returns the record's save, or null without auto-save. */
    setValue(newValue: any): Promise<IRecordSaveOperationResult> | null;
    getFormattedValue(): string | null;
    isValid(): IFieldValidationResult;
}

interface IFieldControl {
    getField(): IGridField;
    getColumn(): IColumn;
    getControlName(): string;
    getParameters(): Partial<IGridValueRendererParameters>;
}

interface IGridControl {
    getFieldControl(): IFieldControl | undefined;
    isCustomRendererEnabled(): boolean;
    getControlProps(): IGridValueRenderer;
    getContext(): ComponentFramework.Context<any, any>;
    getControl(): IGridCellControl;
}

/** A cell on screen. */
interface ICell {
    readonly events: IEventEmitter<ICellEvents>;
    /** Redraws the cell, for state its record does not hold. */
    render(): void;
    getId(): string;
    getRecord(): IRecord;
    getColDef(): IGridColDef;
    getColumnName(): string;
    getElement(): HTMLElement | undefined;
    getNode(): IRowNode<IRecord> | undefined;
    getTheme(): ICellTheme;
    isLoading(): boolean;
    /** Whether the cell's control takes input instead of showing the value. */
    takesInput(): boolean;
    getContext(): IGridColumnContext;
    getAlignment(): IAlignment;
    isBeingEdited(): boolean;
    /** The user stepped into the control this cell draws. */
    startEditing(): void;
    /** The edit is over. */
    finishEditing(): void;
    /** The record's field this cell is bound to, where it is bound to one. */
    getField(): IGridField | undefined;
    createControl(): IGridControl;
    isLocked(): boolean;
    getCommands(): IGridCellCommands;
}

interface ICells {
    readonly events: IEventSubscriber<ICellsEvents>;
    /** Redraws every cell, or only those in columnNames, for state their records do not hold. */
    render(parameters?: { columnNames?: string[]; recordIds?: string[] }): void;
    getCells(): ICell[];
    /** The cell drawing this field, where one is on screen. */
    getCell(record: IRecord, columnName: string): ICell | undefined;
    readonly hooks: {
        /** Which control draws or edits a cell, and the parameters it is handed. */
        readonly control: IHookPoint<GridControlHook>;
        /** Below GRID_MODULE_PRIORITY.grouping, a background is lost while grouped. */
        readonly theme: IHookPoint<GridCellThemeHook>;
        readonly loading: IHookPoint<GridCellLoadingHook>;
        /** Commands show while the row is hovered, focused or selected. */
        readonly commands: IHookPoint<GridCellCommandsHook>;
    };
}


interface IRowsEvents {
    onHighlightedRowsChanged: () => void;
    onRowClicked: (record: IRecord) => void;
}

interface IGridRowHeight {
    /** In pixels, or undefined for the grid's own row height. */
    height?: number;
}

type GridRowHeightHook = (result: IGridRowHeight, params: { record: IRecord; node: IRowNode<IRecord> }) => void;

interface IRows {
    readonly events: IEventSubscriber<IRowsEvents>;
    readonly hooks: {
        readonly height: IHookPoint<GridRowHeightHook>;
    };
    /** Puts the class on every row with a record the rule holds for; pinned rows never take it. */
    addRowClass(className: string, rule: (params: { record: IRecord; node: IRowNode<IRecord> }) => boolean): () => void;
    /** Runs the class rules over the records' rows again. */
    refreshRowClasses(records: IRecord[]): void;
}

type GridColumnLockHook = (result: IGridLock, parameters: IGridColumnLockParameters) => void;
type GridRowLockHook = (result: IGridLock, parameters: IGridRowLockParameters) => void;
type GridCellLockHook = (result: IGridLock, parameters: IGridCellLockParameters) => void;

interface ILocks {
    readonly hooks: {
        /** Locks or opens a column; it starts locked when not valid for update. */
        readonly column: IHookPoint<GridColumnLockHook>;
        /** Locks or opens a row; it starts locked when its record is inactive. */
        readonly row: IHookPoint<GridRowLockHook>;
        /** Locks or opens one cell; it starts locked when its column or row is. */
        readonly cell: IHookPoint<GridCellLockHook>;
    };
    isColumnLocked(columnName: string): boolean;
    isRowLocked(record: IRecord): boolean;
    /** Whether the cell is locked by its column, its row or its own hooks. */
    isCellLocked(record: IRecord, columnName: string): boolean;
    /** The level that locks the cell, or \`undefined\` when it is open. */
    getCellLockLevel(record: IRecord, columnName: string): IGridLockLevel | undefined;
}

type GridValidationHook = (result: IFieldValidationResult, params: { record: IRecord; columnName: string }) => void;

interface IGridValidation {
    readonly hooks: {
        /** An error blocks the record's save. */
        readonly result: IHookPoint<GridValidationHook>;
    };
}

interface ISettings {
    isNavigationEnabled(): boolean;
    isZebraEnabled(): boolean;
    isOptionSetColorsEnabled(): boolean;
    getDefaultRowHeight(): number;
    getMaxVisibleRows(): number;
    /** How tall the grid is, as a CSS length, or undefined while it grows with its rows. */
    getHeight(): string | undefined;
}

interface IKeyboard {
    getKeyBeingPressed(): KeyboardEvent | undefined;
    /** Runs for every key pressed inside the grid. */
    onKeyDown(handler: (event: KeyboardEvent) => void): () => void;
}

/** Something a module draws over the grid. */
interface IGridSurface {
    key: string;
    onRender: () => JSX.Element | null;
}

type GridSurfacesHook = (surfaces: IGridSurface[]) => void;

type IGridRowModelType = 'clientSide' | 'serverSide';

interface IGridRowModelGroupingParameters {
    /** Whether a group row opens itself when it first appears. */
    isGroupOpenByDefault: (node: IRowNode<IRecord>) => boolean;
}

/** What grouping asks of the row model it runs on. */
interface IGridRowModelGrouping {
    applyAgGridOptions: (result: IGridAgGridOptions) => void;
    applyColumnDefinition: (colDef: IGridColDef, isGrouped: boolean) => void;
    onApplyExpandedLevel: (gridApi: GridApi) => void;
    onExpansionChanged: () => void;
}

/** How the grid gets its rows. */
interface IGridRowModel {
    readonly type: IGridRowModelType;
    /** Reloads the rows once new data lands. */
    refresh(): void;
    createGrouping(parameters: IGridRowModelGroupingParameters): IGridRowModelGrouping;
    setSelectedRecordIds(gridApi: GridApi, recordIds: string[]): void;
    getSelectedRecordIds(gridApi: GridApi): string[];
}

interface IGridAgGridOptions {
    options: GridOptions<IRecord>;
}

interface IGridAgGridInitialOptions {
    options: GridOptions<IRecord>;
}

type GridAgGridOptionsHook = (result: IGridAgGridOptions) => void;

/** What the grid's root element is styled with, on top of the grid's own styles. */
interface IGridStyles {
    styles: import('@fluentui/react').IStyle[];
}

type GridStylesHook = (result: IGridStyles, fluentTheme: ITheme) => void;

/** An AG Grid theme from its Theming API; themes don't change in place. */
interface AgGridTheme {
    /** A copy of the theme with these parameters set. */
    withParams(params: { [param: string]: unknown }, mode?: string): AgGridTheme;
}

/** The AG Grid theme a hook edits; replace it. */
interface IGridAgTheme {
    theme: AgGridTheme;
}

type GridThemeHook = (result: IGridAgTheme, fluentTheme: ITheme) => void;

/** The AG Grid theme the grid is drawn in, and the styles of its root element. */
interface IGridTheme {
    readonly hooks: {
        /** A hook over the AG Grid theme, read at mount. */
        readonly agTheme: IHookPoint<GridThemeHook>;
        /** A later style wins where the selectors are equally specific. */
        readonly styles: IHookPoint<GridStylesHook>;
    };
}
type GridAgGridInitialOptionsHook = (result: IGridAgGridInitialOptions) => void;

/** What the grid raises while it shows data; its mount's events are on lifecycle. */
interface IGridEvents {
    onDataLoaded: () => void;
}

/** The running grid: what onSetup and onLoad hand you, and what a module's onLoad gets. */
interface IGrid extends IRuntime {
    readonly events: IEventSubscriber<IGridEvents>;
    /** What reaches the grid after it is built, and what its modules provide. */
    readonly services: IGridServiceRegistry;
    /** The modules the grid was given, by name. */
    readonly modules: { get(name: string): any; find(name: string): any; observe(name: string, callback: (instance: any) => void | (() => void)): () => void };
    readonly hooks: {
        /** A hook over the options AG Grid reads once, when it is created. */
        readonly agGridInitialOptions: IHookPoint<GridAgGridInitialOptionsHook>;
        /** AG Grid is handed an option again whenever its reference changes. */
        readonly agGridOptions: IHookPoint<GridAgGridOptionsHook>;
        /** How a record is opened; the provider opens it when no hook does. */
        readonly openRecord: IHookPoint<GridOpenRecordHook>;
        /** What the modules draw over the grid. */
        readonly surfaces: IHookPoint<GridSurfacesHook>;
    };
    /** What the caller asked the grid to be, with its defaults applied. */
    readonly settings: ISettings;
    /** The column definitions the grid gives AG Grid. */
    readonly columns: IColumns;
    /** Every cell the grid has on screen. */
    readonly cells: ICells;
    /** What is true of a row as a whole. */
    readonly rows: IRows;
    /** What the grid says about the values its records hold. */
    readonly validation: IGridValidation;
    /** The AG Grid theme the grid is drawn in. */
    readonly theme: IGridTheme;
    readonly keyboard: IKeyboard;
    /** The fields of the grid's records, saved as the grid saves. */
    readonly fields: IFields;
    /** The grid's vertical scroll and header height. */
    readonly viewport: { getScrollTop(): number; setScrollTop(top: number): void; getScrollElement(): HTMLElement | undefined; getHeaderHeight(): number };
    /** What the grid's parts keep for the next mount. */
    readonly state: IStateStore;
    readonly pcfContext: IPcfContext;
    readonly datasetControl: IDatasetControl;
    /** Where the records, the columns and the paging come from. */
    readonly provider: IDataProvider;
    /** The Fluent theme the grid mounted with. */
    readonly fluentTheme: ITheme;
    /** Everything the modules draw over the grid, in order. */
    getSurfaces(): IGridSurface[];
    /** Runs the option hooks again. */
    refreshAgGridOptions(): void;
    /** Opens a record as the grid does, through hooks.openRecord and then the provider. */
    openRecord(params: IGridOpenRecordParameters): void;
    /** A label set's strings, as the LabelsProvider around the grid gives them. */
    getLabels(set: ILabelSet): ILabels;
}

interface IGridOpenRecordParameters {
    record: IRecord;
    /** The record to open: the row's own, or the one a lookup link points to. */
    reference: ComponentFramework.EntityReference;
    /** None for a double-click on the row. */
    columnName?: string;
}

/** A record the grid is about to open; a hook that opens it itself sets isHandled. */
interface IGridOpenRecordRequest extends IGridOpenRecordParameters {
    isHandled: boolean;
}

/** Opens a record in place of the provider, by setting isHandled. */
type GridOpenRecordHook = (request: IGridOpenRecordRequest) => void;

type IGridRowSelectionState = 'checked' | 'unchecked' | 'indeterminate';

/** The selection about to be written; a hook may change the ids or cancel it. */
interface IGridRecordsSelection {
    recordIds: string[];
    isCancelled: boolean;
}

/** Runs before a selection is written, awaited in priority order. */
type GridSelectRecordsHook = (selection: IGridRecordsSelection, context: { provider: IDataProvider }) => void | Promise<void>;

/** Adjusts how a row's checkbox reads, starting from whether the row is selected. */
type GridSelectionStateHook = (result: { state: IGridRowSelectionState }, context: { node: IRowNode<IRecord>; record: IRecord }) => void;

interface IRowSelection {
    getMode(): 'single' | 'multiple';
    readonly hooks: {
        readonly selectRecords: IHookPoint<GridSelectRecordsHook>;
        readonly selectionState: IHookPoint<GridSelectionStateHook>;
    };
    /** Selects the records through the hooks.selectRecords hooks. */
    selectRecords(provider: IDataProvider, recordIds: string[]): Promise<void>;
    toggleRecord(record: IRecord): Promise<void>;
    isSelectionColumn(columnName: string | undefined): boolean;
    getRecordSelectionState(node: IRowNode<IRecord>): IGridRowSelectionState;
    isRecordSelectionDisabled(record: IRecord): boolean;
}

interface ISorting {
    getSorting(): Sorting;
    /** Whether the column does not set disableSorting. */
    isColumnSortable(column: IColumn): boolean;
    isSorted(column: IColumn): boolean;
    isSortedDescending(column: IColumn): boolean;
    /** appendToExisting adds to the current sorting. */
    sortColumn(columnName: string, descending?: boolean, appendToExisting?: boolean): void;
    clearColumnSorting(columnName: string): void;
    getSortingLabel(columnName: string, descending?: boolean): string;
    readonly components: IGridSortingComponents;
}

interface IFilteringEvents {
    onFilterOpened: (columnName: string) => void;
    onFilterClosed: () => void;
}

type GridFilterControl = 'operator' | 'value';

interface IGridFilterControlHookParameters {
    column: IColumn;
    control: GridFilterControl;
    /** Which value control, where an operator such as between takes two. */
    index: number;
}

type GridFilterControlParametersHook = (result: { parameters: IParameters }, parameters: IGridFilterControlHookParameters) => void;

interface IFiltering {
    readonly events: IEventEmitter<IFilteringEvents>;
    getFiltering(): Filtering;
    /** Whether the column lists SupportedFilterConditionOperators. */
    isColumnFilterable(column: IColumn): boolean;
    isFiltered(column: IColumn): boolean;
    getColumnFilter(columnName: string): ColumnFilter;
    /** saveToDataset also refreshes the provider without the filter. */
    removeColumnFilter(columnName: string, saveToDataset?: boolean): void;
    getOpenColumnName(): string | undefined;
    getOpenTarget(): HTMLElement | undefined;
    openFilter(columnName: string, target?: HTMLElement): void;
    closeFilter(): void;
    readonly hooks: {
        /** A hook over the parameters the filter callout's operator and value controls are handed. */
        readonly filterControlParameters: IHookPoint<GridFilterControlParametersHook>;
    };
    getFilterControlParameters(parameters: IParameters, filterControl: IGridFilterControlHookParameters): IParameters;
    readonly components: IGridFilteringComponents;
}

interface IGridGrouping {
    getMaxSelectedRecords(): number;
    isColumnGrouped(column: IColumn): boolean;
    canGroupColumn(column: IColumn): boolean;
    /** Whether the row stands for a group rather than for a record. */
    isGroupRow(node: IRowNode<IRecord>): boolean;
    getGroupedValueColumnName(record: IRecord, columnName: string): string;
    /** How many records a group holds, where the column totals a count. */
    getGroupedCount(record: IRecord, columnName: string): number | undefined;
    isColumnExpandable(record: IRecord, columnName: string): boolean;
    isRowGroupedBy(record: IRecord, columnName: string): boolean;
    /** The deepest level open, -1 for none. */
    getExpandedLevel(): number;
    getDeepestLevel(): number;
    /** Opens the groups down to a level. */
    setExpandedLevel(level: number): void;
    toggleGroup(node: IRowNode<IRecord>): void;
    /** Groups or ungroups the rows by the column. */
    toggleColumnGroup(columnName: string): void;
    readonly components: IGridGroupingComponents;
}

interface IGridAggregation {
    readonly components: IGridAggregationComponents;
    canAggregateColumn(column: IColumn): boolean;
    addAggregation(columnName: string, aggregationFunction: AggregationFunction): void;
    removeAggregation(alias: string): void;
    /** What the column's total is called in the totals row. */
    getTotalLabel(columnName: string): string | undefined;
    getAggregateValueColumnName(record: IRecord, columnName: string): string;
}

/** What the store keeps, by id; plain data, so a host can persist it. */
type IStateDictionary = { [id: string]: unknown };

/** Keeps state by id, for whatever needs it back after a remount. */
interface IStateStore {
    get<TValue>(id: string): TValue | undefined;
    set<TValue>(id: string, value: TValue): void;
    delete(id: string): void;
    /** A store over the entry under \`id\`, created on first use. */
    scope(id: string): IStateStore;
}

/** What reaches the grid only after it is built, and what its modules provide. */
interface IGridServiceMap {
    /** AG Grid's own api, there once AG Grid is ready; a last resort for what the hooks cannot express. */
    gridApi: GridApi;
    /** The grid's own element, there once it is mounted. */
    gridRoot: HTMLElement;
}

type IGridDeferredService = 'gridRoot' | 'gridApi';

type IGridServiceRegistry = IServiceRegistry<IGridServiceMap>;

/** The running grid, inside anything the grid draws. */
declare function useGrid(): IGrid;

/** Reads gridApi or gridRoot from inside something the grid draws; undefined until it arrives. */
declare function useGridService<TKey extends keyof IGridServiceMap>(key: TKey): TKey extends IGridDeferredService ? IGridServiceMap[TKey] | undefined : IGridServiceMap[TKey];

/** One of the grid's modules by name, inside anything the grid draws; throws if it was not given. */
declare function useGridModule(name: string): any;

/** Throws outside Grid.Cell.Root. */
declare function useGridCell(): ICell;

/** Undefined outside Grid.Cell.Field. */
declare function useGridField(): IGridField | undefined;

/** Throws outside Grid.ColumnHeader.Root. */
declare function useGridColumnHeader(): IColumnHeader;

/** Formats values in the user's own formatting. */
interface IFormatting {
    formatCurrency(value: number, precision?: number, symbol?: string): string;
    formatDecimal(value: number, precision?: number): string;
    formatInteger(value: number): string;
    formatDateShort(value: Date, includeTime?: boolean): string;
    formatDateLong(value: Date): string;
    /** Minutes, such as 150, as a duration. */
    formatDuration(value: number, hoursPerDay?: number): string;
}

interface IPcfUserSettings {
    languageId: number;
    userId: string;
    userName: string;
    isRTL: boolean;
}

interface IPcfNavigation {
    openAlertDialog(alertStrings: { text: string; confirmButtonLabel?: string; title?: string }): Promise<void>;
    openConfirmDialog(confirmStrings: { text: string; title?: string; subtitle?: string; confirmButtonLabel?: string; cancelButtonLabel?: string }): Promise<{ confirmed: boolean }>;
    openErrorDialog(options: { message?: string; details?: string; errorCode?: number }): Promise<void>;
    openForm(options: { entityName: string; entityId?: string }): Promise<unknown>;
}

/** The PCF context the controls are drawn in. */
interface IPcfContext {
    formatting: IFormatting;
    userSettings: IPcfUserSettings;
    navigation: IPcfNavigation;
}

/** Throws outside PcfContextProvider. */
declare function usePcfContext(): IPcfContext;

/** The provider of the DatasetControl around; throws outside one. */
declare function useDataProvider(): IDataProvider;
/** The provider of the DatasetControl around, drawing the component again on each of the events. */
declare function useDataProviderEvents(events: (keyof IDataProviderEventListeners)[]): IDataProvider;
declare const useEventEmitter: typeof import('@talxis/base-controls').useEventEmitter;
/** Keeps state by id in a plain dictionary, written in place. */
declare class StateStore implements IStateStore {
    constructor(parameters?: { state?: IStateDictionary });
    get<TValue>(id: string): TValue | undefined;
    set<TValue>(id: string, value: TValue): void;
    delete(id: string): void;
    scope(id: string): IStateStore;
}
/** Hands one state store to every control below it; a fresh in-memory one without \`store\`. */
declare const StateProvider: (props: { store?: IStateStore; children?: React.ReactNode }) => JSX.Element;
/** Returns the store from the nearest StateProvider, or the page-wide one without it. */
declare function useStateStore(): IStateStore;
/** The store a control keeps its state in, per view inside a DatasetControl; stateKey is read once, at mount. */
declare function useControlStateStore(stateKey: string | undefined): IStateStore;

/** The form field the component sits in, or the one named. */
declare const useField: typeof import('@talxis/base-controls').useField;
/** Draws the Base Controls field for a data type, from PCF-style bindings. */
declare const NestedControlRenderer: (props: Omit<React.ComponentProps<typeof import('@talxis/base-controls').NestedControlRenderer>, 'context'> & { context: IPcfContext }) => JSX.Element;
/** Picks the Base Controls field for a column's data type. */
declare const BaseControls: typeof import('@talxis/base-controls').BaseControls;
/** The FormV2 the component is inside of. */
declare const useFormV2: typeof import('@talxis/base-controls').useFormV2;
type IForm = import('@talxis/base-controls').IForm;
/** A record held in memory, for a form that has no data provider of its own. */
declare const createMemoryRecord: typeof import('@talxis/base-controls').createMemoryRecord;

declare const FluentProvider: typeof import('@fluentui/react-components').FluentProvider;
declare const webLightTheme: typeof import('@fluentui/react-components').webLightTheme;
/** Fluent UI v9 and its icons, imported by name in a snippet. */
declare module '@fluentui/react-components';
declare module '@fluentui/react-icons';
declare const Toaster: typeof import('@fluentui/react-components').Toaster;
declare const Toast: typeof import('@fluentui/react-components').Toast;
declare const ToastTitle: typeof import('@fluentui/react-components').ToastTitle;
declare const ToastBody: typeof import('@fluentui/react-components').ToastBody;
declare const useToastController: typeof import('@fluentui/react-components').useToastController;

/** What a module's onLoad gets besides its host. */
interface IModuleLoadParameters {
    /** Aborted when the mount goes or another module fails, so a load can cancel what it started. */
    signal: AbortSignal;
}

/** The instances grid modules provide, by name; extend it for a module of your own. */
interface IGridModuleMap {
    rowModel: any;
    rowSelection: any;
    cellSelection: any;
    clipboard: any;
    editing: any;
    sorting: any;
    filtering: any;
    grouping: any;
    aggregation: any;
    license: void;
    checklist: any;
    taskTree: any;
}

/** An optional feature a grid can be given; TName is its name in IGridModuleMap. */
interface IGridModule<TName extends keyof IGridModuleMap = keyof IGridModuleMap> {
    /** Unique within the grid; what onLoad returns is provided under it. */
    name: TName;
    /** Lower loads first; modules of the same priority load at the same time. Defaults to 0. */
    priority?: number;
    /** AG Grid modules the feature needs. */
    agGridModules?: any[];
    /** Called once as the grid loads, before AG Grid exists; may return a promise. */
    onLoad(grid: IGrid, context: IModuleLoadParameters): any;
    /** Called as the grid tears down. */
    onDestroy?(instance: any): void;
}

/** AG Grid's module behind gridApi.flashCells. */
declare const HighlightChangesModule: unknown;

/** Where built-in hooks run; all are below 0, so a hook at the default priority 0 runs after them. */
declare const HOOK_PRIORITY: {
    readonly core: -3000;
    readonly module: -2000;
    readonly extension: -1000;
};

/** Where the grid's modules run their hooks, in the HOOK_PRIORITY.module band. */
declare const GRID_MODULE_PRIORITY: {
    readonly rowModel: -1990;
    readonly editing: -1985;
    readonly rowSelection: -1980;
    readonly editingSelectionColumn: -1979;
    readonly cellSelection: -1970;
    readonly sorting: -1960;
    readonly filtering: -1950;
    readonly grouping: -1940;
    readonly aggregation: -1930;
    readonly clipboard: -1920;
};

/** The id of the column a record locked as a whole shows its lock in. */
declare const RECORD_LOCK_COLUMN_KEY: 'recordLock';
/** The id of the row selection's checkbox column. */
declare const SELECTION_COLUMN_KEY: '__checkbox__virtual';
/** The id of the column a row reports its save in. */
declare const RECORD_SAVE_COLUMN_KEY: 'recordSaveStatus';
/** The class on the row of a record locked as a whole. */
declare const LOCKED_RECORD_ROW_CLASS: 'talxis__baseControl__GridRow--locked';
/** The id of the column whose header opens and closes the groups a level at a time. */
declare const GROUP_EXPANSION_COLUMN_KEY: 'groupExpansion';
/** The width of a column that does not say, in pixels. */
declare const DEFAULT_COLUMN_WIDTH: 200;

declare const GRID_LABELS: ILabelSet;
declare const GRID_SORTING_LABELS: ILabelSet;
declare const GRID_FILTERING_LABELS: ILabelSet;
declare const GRID_GROUPING_LABELS: ILabelSet;
declare const GRID_AGGREGATION_LABELS: ILabelSet;

interface IGridUiCellContainerComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface IGridUiCellControlComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of what a cell shows while it waits. */
interface IGridUiCellLoadingComponents {
    onRender: (props: ICellUiLoadingRenderProps) => JSX.Element | null;
}
/** What a waiting cell's placeholder is handed. */
type ICellUiLoadingRenderProps = IUiShimmerRenderProps;
/** A placeholder drawn while something loads. */
interface IUiShimmerRenderProps {
    className: string;
    isLoading: boolean;
    /** What is drawn once it has loaded. */
    children?: React.ReactNode;
}

/** The replaceable pieces of the commands a cell offers. */
interface IGridUiCellCommandsComponents {
    /** What the bar is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderCommandBar: (props: ICellUiCommandBarRenderProps) => JSX.Element | null;
}
/** What a cell's command bar is handed. */
interface ICellUiCommandBarRenderProps {
    className: string;
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands: IUiCommand[];
    /** Put on the icon of a command drawn from an \`iconUrl\`. */
    imageIconClassName: string;
}
/** Something the user can run, drawn by a slot as a button or a menu item. */
interface IUiCommand {
    key: string;
    text: string;
    /** A short note drawn after the text, such as a tag. */
    secondaryText?: string;
    /** A Fluent UI icon name. */
    iconName?: string;
    /** An image drawn in place of the icon. */
    iconUrl?: string;
    /** Drawn as the icon alone; the text stays for menus and screen readers. */
    iconOnly?: boolean;
    /** The tooltip, when it says more than the text. */
    title?: string;
    disabled?: boolean;
    checked?: boolean;
    /** Drawn as an action that destroys something, such as in the error colour. */
    destructive?: boolean;
    /** Opened as a submenu instead of running the command. */
    commands?: IUiCommand[];
    /** Draws the command's menu in place of \`commands\`. */
    onRenderMenu?: (props: IUiCommandMenuRenderProps) => React.ReactNode;
    onExecute?: (parameters?: IUiCommandExecuteParameters) => void;
}
/** What a command's own menu is handed. */
interface IUiCommandMenuRenderProps {
    /** Closes the menu. */
    onDismiss: () => void;
}
/** How a command was run. */
interface IUiCommandExecuteParameters {
    /** Whether Shift was held, such as to add to a sort rather than replace it. */
    shiftKey: boolean;
}

/** The replaceable pieces of what says a cell's value cannot be changed. */
interface IGridUiCellLockIconComponents {
    /** The icon carrying the message. */
    onRender: (props: ICellUiLockIconRenderProps) => JSX.Element | null;
}
/** What the lock is handed. */
interface ICellUiLockIconRenderProps {
    className: string;
    /** Why the value cannot be changed. */
    message?: string;
}

/** The replaceable pieces of what a cell says about an invalid value. */
interface IGridUiCellFieldErrorComponents {
    /** What marks the cell's edges. */
    onRenderOutline: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The icon carrying the message. */
    onRenderIcon: (props: ICellUiFieldErrorIconRenderProps) => JSX.Element | null;
}
/** What the icon of an invalid cell is handed. */
interface ICellUiFieldErrorIconRenderProps {
    className: string;
    /** What is wrong with the value. */
    message: string;
}

/** The replaceable pieces of what a row is dragged taller by. */
interface IGridUiCellResizeGripComponents {
    /** What the cell's content and the grip are drawn in. */
    onRender: (props: ICellUiResizeGripRenderProps) => JSX.Element | null;
    /** What the drag is started from. */
    onRenderGrip: (props: ICellUiResizeGripGripRenderProps) => JSX.Element | null;
}
/** What the box a row is resized from is handed. */
interface ICellUiResizeGripRenderProps {
    className: string;
    /** Measured as the drag starts. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}
/** What the grip is handed. */
interface ICellUiResizeGripGripRenderProps {
    className: string;
    /** Listened on for the drag. */
    gripRef: React.RefObject<HTMLDivElement>;
}













interface IFileValue {
    fileName: string;
    fileSize?: number;
    fileUrl?: string;
    thumbnailUrl?: string;
    mimeType?: string;
}

interface IGridUiValueRendererTextProps {
    text: string | null;
    isMultiline?: boolean;
    isPlaceholder?: boolean;
}

interface IGridUiValueRendererLinkProps {
    text: string | null;
    /** Without one, the link only calls onClick. */
    href?: string;
    onClick?: () => void;
    isMultiline?: boolean;
}

interface IGridUiValueRendererLookupProps {
    children: JSX.Element[];
}

interface IGridUiValueRendererFileProps {
    file: IFileValue;
    isImage: boolean;
}

interface IGridUiValueRendererOptionSetOption {
    label: string;
    value?: string | number;
    color?: string;
}


/** The replaceable pieces of an option set. */
interface IGridUiValueRendererOptionSetComponents {
    /** What the options are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** One option. */
    onRenderOption: (props: IOptionSetRendererOptionRenderProps) => JSX.Element;
}
/** What an option renderer is handed. */
interface IOptionSetRendererOptionRenderProps {
    option: IGridUiValueRendererOptionSetOption;
}


/** The replaceable pieces of a value. */
interface IGridUiValueRendererComponents {
    /** The box the value sits in; its \`children\` are the icons and the value. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** A text value, or with \`isPlaceholder\` what an empty value shows in place of itself. */
    onRenderText: (props: IGridUiValueRendererTextProps) => JSX.Element;
    /** One link: an address it navigates to, a record it opens, or neither. */
    onRenderLink: (props: IGridUiValueRendererLinkProps) => JSX.Element;
    /** What holds a lookup's links, however many records it names. */
    onRenderLookup: (props: IGridUiValueRendererLookupProps) => JSX.Element;
    onRenderFile: (props: IGridUiValueRendererFileProps) => JSX.Element;
    /** The options of an option set value drawn as tags. */
    options?: Partial<IGridUiValueRendererOptionSetComponents>;
    /** The icons before and after the value. */
    affixIcon?: Partial<ICellUiAffixIconComponents>;
}
/** The replaceable pieces of an icon beside a value. */
interface ICellUiAffixIconComponents {
    onRender: (props: ICellUiAffixIconRenderProps) => JSX.Element | null;
}
/** What the affix icon slot is handed. */
interface ICellUiAffixIconRenderProps {
    className: string;
    /** Which side of the value it sits on. */
    position: 'prefix' | 'suffix';
    iconName?: string;
    /** An image drawn in place of a named icon. */
    iconUrl?: string;
    title?: string;
}

/** The cell of a host, such as a grid, that a control is drawn in. */
interface IControlHostCell {
    /** Tells the host the control has nothing more to take. */
    finishEditing(): void;
}

/** The parameters a cell's control is handed. */
interface IGridValueRendererParameters extends IParameters {
    value: { raw: any };
    ColumnAlignment: { raw: IAlignment };
    CellType: { raw: 'renderer' | 'editor' };
    EnableNavigation: { raw: boolean; type?: string };
    EnableOptionSetColors?: { raw: boolean; type?: string };
    IsPrimaryColumn?: { raw: boolean; type?: string };
    IsMultiline?: { raw: boolean; type?: string };
    Column: { raw: IColumn | undefined };
    Cell: { raw: ICell | undefined };
    /** Always the grid's own provider, also in a group row. */
    Provider: { raw: IDataProvider };
    /** The grid the value is drawn in, which opens records. */
    Runtime: { raw: IGrid };
    Record: { raw: IRecord };
    PrefixIcon: { raw: IIconProps | null };
    SuffixIcon: { raw: IIconProps | null };
    /** Defaults to ---. */
    Placeholder?: { raw: string | null; type?: string };
}

/** What draws a cell's value. */
interface IGridValueRenderer {
    context: ComponentFramework.Context<any>;
    parameters: IGridValueRendererParameters;
    /** Put on the element the value is drawn in, alongside its own class. */
    className?: string;
    components?: Partial<IGridUiValueRendererComponents>;
    onNotifyOutputChanged?: (outputs: { [key: string]: any }) => void;
}



interface IGridCellColumnControlComponents {
    /** What draws the value, handed the default as defaultRender. */
    onRender: (props: IGridValueRenderer, defaultRender: (props: IGridValueRenderer) => JSX.Element | null) => JSX.Element | null;
}

/** The replaceable pieces of a cell, drawn whether it is being edited or not. */
interface ICellComponents {
    resizeGrip?: Partial<IGridUiCellResizeGripComponents>;
    container?: Partial<IGridUiCellContainerComponents>;
    loading?: Partial<IGridUiCellLoadingComponents>;
    control?: Partial<IGridUiCellControlComponents>;
    columnControl?: Partial<IGridCellColumnControlComponents>;
}

/** The replaceable pieces of a cell, by the part they belong to. */
interface IGridCellRendererComponents extends ICellComponents {
    fieldError?: Partial<IGridUiCellFieldErrorComponents>;
    commands?: Partial<IGridUiCellCommandsComponents>;
    /** What says the cell is locked for its record; drawn only with the editing module. */
    lockIcon?: Partial<IGridUiCellLockIconComponents>;
}

/** What AG Grid hands whatever renders a cell. */
interface IGridCellParams extends ICellRendererParams<IRecord> {
    data: IRecord;
}





















/** The replaceable pieces of the element a column header's content is drawn in. */
interface IGridUiColumnHeaderContainerComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}
/** The replaceable pieces of the button a column header opens its menu with. */
interface IGridUiColumnHeaderButtonComponents {
    onRender: (props: IColumnHeaderUiButtonRenderProps) => JSX.Element | null;
}
/** What a column header's menu button is handed. */
interface IColumnHeaderUiButtonRenderProps {
    className: string;
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
}

interface IGridUiColumnHeaderContentComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of what a column is called. */
interface IGridUiColumnHeaderLabelComponents {
    onRender: (props: IColumnHeaderUiLabelRenderProps) => JSX.Element | null;
}
/** What a column's name is handed. */
interface IColumnHeaderUiLabelRenderProps {
    className: string;
    text?: string;
}

/** The replaceable pieces of what says a column asks for a value. */
interface IGridUiColumnHeaderRequiredMarkerComponents {
    onRender: (props: IColumnHeaderUiRequiredMarkerRenderProps) => JSX.Element | null;
}
/** What the required marker is handed. */
interface IColumnHeaderUiRequiredMarkerRenderProps {
    className: string;
}

interface IGridUiColumnHeaderPrefixComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface IGridUiColumnHeaderSuffixComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of the menu a column header opens. */
interface IGridUiColumnHeaderMenuComponents {
    onRender: (props: IColumnHeaderUiMenuRenderProps) => JSX.Element | null;
}
/** What the menu a column header opens is handed. */
interface IColumnHeaderUiMenuRenderProps {
    /** Put on the menu, which is drawn outside the header. */
    className: string;
    /** One group a section, under the section's title. */
    groups: IUiCommandGroup[];
    /** The element the menu is drawn against. */
    anchor?: HTMLElement;
    onDismiss: () => void;
}
/** Commands under an optional heading. */
interface IUiCommandGroup {
    key: string;
    title?: string;
    /** A Fluent UI icon name drawn beside the title. */
    iconName?: string;
    commands: IUiCommand[];
}









/** The replaceable pieces of a column header, by the part they belong to. */
interface IGridColumnHeaderRendererComponents {
    container?: Partial<IGridUiColumnHeaderContainerComponents>;
    button?: Partial<IGridUiColumnHeaderButtonComponents>;
    prefix?: Partial<IGridUiColumnHeaderPrefixComponents>;
    content?: Partial<IGridUiColumnHeaderContentComponents>;
    label?: Partial<IGridUiColumnHeaderLabelComponents>;
    requiredMarker?: Partial<IGridUiColumnHeaderRequiredMarkerComponents>;
    suffix?: Partial<IGridUiColumnHeaderSuffixComponents>;
    menu?: Partial<IGridUiColumnHeaderMenuComponents>;
}

/** What AG Grid hands a header component that the grid reads. */
interface IColumnHeaderParams {
    column: Column;
    /** The element AG Grid draws the header in. */
    eGridHeader?: HTMLElement;
}

/** What colDef.headerComponentParams sets to change a column's header. */
interface IGridColumnHeaderRendererParameters {
    /** The seed the header's theme is generated from. */
    theme?: ITheme;
    components?: IGridColumnHeaderRendererComponents;
}












/** The replaceable pieces of the empty state. */
interface IDatasetControlUiEmptyStateComponents {
    /** What the icon and the message are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** What is drawn above the message. */
    onRenderIcon: (props: IDatasetControlUiEmptyStateIconRenderProps) => JSX.Element | null;
    /** What says there is nothing to show. */
    onRenderText: (props: IDatasetControlUiEmptyStateTextRenderProps) => JSX.Element | null;
}
/** What the empty state's icon is handed. */
interface IDatasetControlUiEmptyStateIconRenderProps {
    className: string;
}
/** What the empty state's message is handed. */
interface IDatasetControlUiEmptyStateTextRenderProps {
    className: string;
    text: string;
}



/** The replaceable pieces of a row that is loading. */
interface IGridUiRowLoadingComponents {
    /** What stands in for the row until its records arrive. */
    onRender: (props: IRowUiLoadingRenderProps) => JSX.Element | null;
}
/** What a loading row's placeholder is handed. */
type IRowUiLoadingRenderProps = IUiShimmerRenderProps;

/** The replaceable pieces of a row that failed. */
interface IGridUiRowErrorComponents {
    /** What says what went wrong. */
    onRender: (props: IRowUiErrorRenderProps) => JSX.Element | null;
}
/** What a failed row is handed. */
interface IRowUiErrorRenderProps {
    className: string;
    /** What went wrong. */
    message: string;
}























/** Replaces parts of what the grid draws over its rows. */
interface IGridOverlayComponents {
    emptyState?: Partial<IDatasetControlUiEmptyStateComponents>;
}

/** Replaces parts of the rows the grid draws in place of records. */
interface IGridRowComponents {
    loading?: Partial<IGridUiRowLoadingComponents>;
    error?: Partial<IGridUiRowErrorComponents>;
}

/** Replaces parts of what the grid draws itself. */
interface IGridComponents {
    overlays?: IGridOverlayComponents;
    rows?: IGridRowComponents;
}

interface IGridProps {
    /** What this grid is made of, in load order; read once, at mount, and must hold a row model. */
    modules: IGridModule[];
    /** True by default and read once, at mount. */
    enableNavigation?: boolean;
    /** Read once, at mount. */
    enableOptionSetColors?: boolean;
    /** True by default and read once, at mount. */
    enableZebra?: boolean;
    /** 42 pixels by default and read once, at mount. */
    rowHeight?: number;
    /** 15 by default. */
    maxVisibleRows?: number;
    /** Without one, the grid grows to fit its rows up to maxVisibleRows. */
    height?: string;
    className?: string;
    components?: IGridComponents;
    /** The key the grid's state is kept under, per view inside a DatasetControl. */
    stateKey?: string;
    /** Called with each new grid, before it loads; subscribe and keep refs here. */
    onSetup?: (grid: IGrid) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (grid: IGrid) => void;
    /** Awaited after the modules load and before AG Grid renders, on every mount. */
    onLoad?: (grid: IGrid) => void | Promise<void>;
}









interface IRowSelectionModuleParameters {
    mode: 'single' | 'multiple';
}

interface IGridCellSelectionOptions {
    suppressMultiRanges?: boolean;
    /** The fill handle does not change records. */
    handle?: { mode: 'range' } | { mode: 'fill'; direction?: 'x' | 'y' | 'xy'; suppressClearOnFillReduction?: boolean };
    enableHeaderHighlight?: boolean;
}

interface IGridClipboardOptions {
    clipboardDelimiter?: string;
    copyHeadersToClipboard?: boolean;
    copyGroupHeadersToClipboard?: boolean;
    suppressCutToClipboard?: boolean;
    suppressClipboardPaste?: boolean;
    suppressClipboardApi?: boolean;
    suppressLastEmptyLineOnPaste?: boolean;
    processCellForClipboard?: (params: ProcessCellForExportParams<IRecord>) => any;
    processHeaderForClipboard?: (params: ProcessHeaderForExportParams) => any;
    processGroupHeaderForClipboard?: (params: ProcessGroupHeaderForExportParams) => any;
    processCellFromClipboard?: (params: ProcessCellForExportParams<IRecord>) => any;
    processDataFromClipboard?: (params: ProcessDataFromClipboardParams) => string[][] | null;
    sendToClipboard?: (params: SendToClipboardParams) => void;
}


/** The replaceable pieces of the icon a sorted column shows in its header. */
interface IGridSortingIconComponents {
    onRenderIcon: (props: IGridSortingIconRenderProps) => JSX.Element | null;
}
/** What the sort icon is handed. */
interface IGridSortingIconRenderProps {
    descending: boolean;
}

interface IGridSortingComponents {
    /** What a sorted column shows in its header. */
    sortIcon?: Partial<IGridSortingIconComponents>;
}

interface ISortingModuleParameters {
    components?: IGridSortingComponents;
}

/** The replaceable pieces of the icon a filtered column shows in its header. */
interface IGridFilteringIconComponents {
    onRenderIcon: () => JSX.Element | null;
}

/** The replaceable pieces of the callout a column's filter is set in. */
interface IFilteringUiCalloutComponents {
    /** What everything is drawn in, pointed at the column's header. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** The title and the close button. */
    header?: Partial<IFilteringUiCalloutHeaderComponents>;
}
/** The replaceable pieces of the filter callout's header. */
interface IFilteringUiCalloutHeaderComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderTitle: (props: IFilteringUiCalloutTitleRenderProps) => JSX.Element | null;
    onRenderCloseButton: (props: IFilteringUiCalloutCloseButtonRenderProps) => JSX.Element | null;
}
/** What the title is handed. */
interface IFilteringUiCalloutTitleRenderProps {
    className: string;
    text: string;
}
/** What the close button is handed. */
interface IFilteringUiCalloutCloseButtonRenderProps {
    className: string;
    onClose: () => void;
}

interface IGridFilteringComponents {
    /** What a filtered column shows in its header. */
    filterIcon?: Partial<IGridFilteringIconComponents>;
    /** The callout a column's filter is set in. */
    filterCallout?: Partial<IFilteringUiCalloutComponents>;
}

interface IFilteringModuleParameters {
    components?: IGridFilteringComponents;
}

/** The replaceable pieces of the icon a grouped column shows in its header. */
interface IGridGroupingIconComponents {
    onRenderIcon: () => JSX.Element | null;
}


/** The replaceable pieces of what opens and closes one group. */
interface IGroupingUiToggleComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderButton: (props: IGroupingUiToggleButtonRenderProps) => JSX.Element | null;
}
/** What a group's chevron is handed. */
interface IGroupingUiToggleButtonRenderProps {
    className: string;
    isExpanded: boolean;
    /** The accessible name and tooltip. */
    text?: string;
    onToggle: () => void;
}

/** The replaceable pieces of how many records a group holds. */
interface IGroupingUiCountComponents {
    onRender: (props: IGroupingUiCountRenderProps) => JSX.Element | null;
}
/** What a group's count is handed. */
interface IGroupingUiCountRenderProps {
    className: string;
    count: number;
}


/** What a group row draws in the column it is grouped by. */
interface IGroupingCellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'control' | 'columnControl' | 'commands'> {
    /** The chevron that opens and closes the group. */
    toggle?: Partial<IGroupingUiToggleComponents>;
    /** How many records the group holds. */
    count?: Partial<IGroupingUiCountComponents>;
}


interface IGridGroupingComponents {
    /** What a grouped column shows in its header, before the name. */
    groupingIcon?: Partial<IGridGroupingIconComponents>;
    groupCell?: IGroupingCellComponents;
}


interface IGroupingModuleParameters {
    components?: IGridGroupingComponents;
    /** True by default. */
    enableUserGrouping?: boolean;
    /** nested by default. */
    type?: 'nested' | 'flat';
    /** -1 by default. */
    defaultExpandedLevel?: number;
    /** True by default. */
    pinGroupedColumns?: boolean;
    /** 5000 by default. */
    maxSelectedRecords?: number;
}

/** The replaceable pieces of what a total reads as. */
interface IAggregationUiTotalValueComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** What the total is of, drawn only when there is a label. */
    onRenderLabel: (props: IAggregationUiTotalValueTextRenderProps) => JSX.Element | null;
    /** The total, formatted. */
    onRenderValue: (props: IAggregationUiTotalValueTextRenderProps) => JSX.Element | null;
}
/** What a piece of a total is handed. */
interface IAggregationUiTotalValueTextRenderProps {
    className: string;
    text?: string;
}

/** What a column that totals something draws in the totals row. */
interface IAggregationTotalCellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'commands'> {
    totalValue?: Partial<IAggregationUiTotalValueComponents>;
}

/** What a column that totals something draws in a group's row. */
interface IAggregationAggregateCellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'control' | 'columnControl' | 'commands'> {}

interface IGridAggregationComponents {
    totalCell?: IAggregationTotalCellComponents;
    aggregateCell?: IAggregationAggregateCellComponents;
}

interface IAggregationModuleParameters {
    /** True by default. */
    enableUserAggregation?: boolean;
    components?: IGridAggregationComponents;
}

interface ILicenseModuleParameters {
    /** The AG Grid Enterprise key. */
    key: string;
}





















interface INotificationCardAction {
    key: string;
    text: string;
    iconName?: string;
    onClick: () => void;
}

/** The replaceable pieces of a notification card. */
interface INotificationCardComponents {
    /** The card; its \`children\` are the title, the message and the actions. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderTitle: (props: INotificationCardTitleRenderProps) => JSX.Element | null;
    onRenderMessage: (props: INotificationCardMessageRenderProps) => JSX.Element | null;
    /** The row of actions; its \`children\` are the actions. */
    onRenderActions: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderAction: (props: INotificationCardActionRenderProps) => JSX.Element | null;
}
/** The card's title. */
interface INotificationCardTitleRenderProps {
    className: string;
    text: string;
    /** Whether a message follows, so the title leads it. */
    hasMessage: boolean;
}
/** The card's message. */
interface INotificationCardMessageRenderProps {
    text: string;
}
/** One of what can be done about the notification. */
interface INotificationCardActionRenderProps {
    className?: string;
    text: string;
    iconName?: string;
    /** The first of up to two actions. */
    isPrimary: boolean;
    /** Links once there are more than two actions. */
    appearance: 'button' | 'link';
    onExecute: () => void;
}

interface INotificationCardProps {
    title?: string;
    message?: string;
    /** More than two are drawn as links. */
    actions?: INotificationCardAction[];
    components?: Partial<INotificationCardComponents>;
}


/** A bar the notification bar draws. */
interface INotificationMessageBarRenderProps {
    className: string;
    /** \`single\` for a lone message, \`group\` for the bar folding several, \`child\` for each one listed under it. */
    variant: 'single' | 'group' | 'child';
    /** The most severe level among its messages. */
    level: INotificationMessage['level'];
    /** The message, or the group's summary. */
    children: React.ReactNode;
    /** Drawn at the bar's end, such as the toggle of a group. */
    actions?: React.ReactNode;
    /** Shows a close button. */
    onDismiss?: () => void;
}

/** The replaceable pieces of a notification bar. */
interface INotificationMessageBarComponents {
    /** What several messages are drawn in, folded under one bar. */
    onRenderGroup: (props: INotificationMessageBarGroupRenderProps) => JSX.Element | null;
    /** Every bar drawn: the single one, the grouped one and each message listed under it. */
    onRenderMessageBar: (props: INotificationMessageBarRenderProps) => JSX.Element | null;
    onRenderMessage: (props: INotificationMessageBarMessageRenderProps) => JSX.Element | null;
    onRenderToggleButton: (props: INotificationMessageBarToggleRenderProps) => JSX.Element | null;
    /** The unfolded list of a group; its \`children\` are the bars. */
    onRenderList: (props: IUiCalloutRenderProps) => JSX.Element | null;
}
/** What holds a group's bar and its unfolded list. */
interface INotificationMessageBarGroupRenderProps {
    className: string;
    /** What the unfolded list is drawn under. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
    /** Folds or unfolds the group; a click anywhere on its bar calls it. */
    onToggle: () => void;
}
/** A message's text. */
interface INotificationMessageBarMessageRenderProps {
    /** The message, as HTML. */
    html: string;
}
/** The chevron of a group; a click anywhere on the group toggles it. */
interface INotificationMessageBarToggleRenderProps {
    className: string;
    isUnfolded: boolean;
}

interface INotificationMessageBarProps {
    /** Several messages fold into one bar; onDismiss gives a message a close button. */
    messages?: INotificationMessage[];
    components?: Partial<INotificationMessageBarComponents>;
}


/** Holds every row at once. */
declare function createClientSideRowModelModule(): IGridModule;
/** An AG Grid Enterprise module that reads a level at a time. */
declare function createServerSideRowModelModule(): IGridModule;
interface IClientSideGridProps extends Omit<IGridProps, 'modules'> {
    /** Further modules, loaded with the row model; read once, at mount. */
    modules?: IGridModule[];
}
interface IServerSideGridProps extends Omit<IGridProps, 'modules'> {
    /** Further modules, loaded with the row model; read once, at mount. */
    modules?: IGridModule[];
}
/** Licenses AG Grid Enterprise. */
declare function createLicenseModule(options: ILicenseModuleParameters): IGridModule;
/** Lets rows be selected from a checkbox column. */
declare function createRowSelectionModule(options: IRowSelectionModuleParameters): IGridModule;
/** An AG Grid Enterprise module for highlighting ranges of cells. */
declare function createCellSelectionModule(options?: IGridCellSelectionOptions): IGridModule;
/** AG Grid Enterprise copying, with no paste into records. */
declare function createClipboardModule(options?: IGridClipboardOptions): IGridModule;
/** Lets the cells be edited, and saves each edit with enableAutoSave. */
declare function createEditingModule(options?: { enableAutoSave?: boolean }): IGridModule;
/** Lets a column be sorted from its menu, unless it sets disableSorting. */
declare function createSortingModule(options?: ISortingModuleParameters): IGridModule;
/** Lets a column with filter operators be filtered from its menu. */
declare function createFilteringModule(options?: IFilteringModuleParameters): IGridModule;
/** Groups the rows by a column with AG Grid Enterprise. */
declare function createGroupingModule(options?: IGroupingModuleParameters): IGridModule;
/** Shows totals in a row pinned under the rest. */
declare function createAggregationModule(options?: IAggregationModuleParameters): IGridModule;
/** Which of the provider's columns carry the label, the order and the completion state. */
/** What makes the grid a checklist: grid.modules.find('checklist'). */
interface IChecklist {
    /** The columns the checklist works with. */
    getFieldMapping(): IChecklistFieldMapping;
    /** Whether the record is one of the list's items, not the row that adds one. */
    isItem(record: IRecord): boolean;
    /** Whether the item is finished. */
    isCompleted(record: IRecord): boolean;
}

interface IChecklistFieldMapping {
    /** Column holding the item's label. */
    name: string;
    /** Column the list is ordered by, hidden from the grid. */
    stackRank: string;
    /** Boolean column the item's completion is stored in, drawn as the checkbox column. */
    completed: string;
}

/** The strings a checklist draws on top of the grid's own. */

declare const CHECKLIST_LABELS: ILabelSet;
/** The notification bar's strings, keys \`notificationMessageBar.*\`. */
declare const NOTIFICATION_MESSAGE_BAR_LABELS: ILabelSet;

/** The replaceable pieces of the completion checkbox. */
interface IChecklistUiCompletionCheckboxComponents {
    onRender: (props: IChecklistUiCompletionCheckboxRenderProps) => JSX.Element | null;
    onRenderCheck: (props: IChecklistUiCompletionCheckboxCheckRenderProps) => JSX.Element | null;
}
/** What the completion checkbox's button is handed. */
interface IChecklistUiCompletionCheckboxRenderProps extends IUiCheckboxRenderProps {
    /** Its tooltip. */
    title: string;
    children: React.ReactNode;
}
/** What the check is handed. */
interface IChecklistUiCompletionCheckboxCheckRenderProps {
    className: string;
    checked: boolean;
    /** Whether the user just ticked it, so it pops. */
    isPopping: boolean;
}
/** A box the user ticks. */
interface IUiCheckboxRenderProps {
    className: string;
    checked: boolean;
    /** Some but not all of what it stands for is ticked. */
    indeterminate?: boolean;
    disabled?: boolean;
    ariaLabel?: string;
    onToggle: () => void;
}

interface IChecklistProps extends Omit<IGridProps, 'modules'> {
    /** Read once, at mount. */
    fieldMapping: IChecklistFieldMapping;
    /** Defaults to an auto-saving editing module; a list without editing is read-only. Read once, at mount. */
    modules?: IGridModule[];
}

/** The cell an item is ticked off in; put it on a column through the grid's column hooks. */
/** The completion cell's pieces: the cell's own, and the checkbox under \`checkbox\`. */
interface IChecklistCompletionCellComponents extends IGridCellRendererComponents {
    checkbox?: Partial<IChecklistUiCompletionCheckboxComponents>;
}


/** The replaceable pieces of an item's name. */
interface IChecklistUiNameCellComponents {
    /** The box the name is drawn in. */
    onRender: (props: IChecklistUiNameCellRenderProps) => JSX.Element | null;
}
/** What an item's name is handed. */
interface IChecklistUiNameCellRenderProps {
    /** Carries the strike-through once the item is finished. */
    className: string;
    isCompleted: boolean;
    children?: React.ReactNode;
}

/** The name cell's pieces: the cell's own, and the struck-through name under \`name\`. */
interface IChecklistNameCellComponents extends IGridCellRendererComponents {
    name?: Partial<IChecklistUiNameCellComponents>;
}


/** Sorts the provider by the checklist's stackRank column; call it before the provider loads. */
declare const sortChecklistProvider: <TProvider extends IDataProvider>(provider: TProvider, fieldMapping: Pick<IChecklistFieldMapping, 'stackRank'>) => TProvider;

declare const ContextualMenuItemType: typeof import('@fluentui/react').ContextualMenuItemType;

/** A related entity a view's columns come from. */
type ILinkEntityExposedExpression = import('@talxis/client-libraries').ILinkEntityExposedExpression;

/** A view's column: its name, plus any column fields to override. */
type IDatasetControlViewColumn = Pick<IColumn, 'name'> & Partial<IColumn>;

/** What a view sets up, resolved only when it is opened. */
interface IDatasetControlViewDefinition<TData = unknown> {
    /** The columns the view shows, completed from the provider's available columns and set on it. */
    columns: IDatasetControlViewColumn[];
    /** The related entities the view's columns come from, set on the provider with them. */
    linking?: ILinkEntityExposedExpression[];
    /** What else the view carries, read through getView().data. */
    data?: TData;
}

/** A view the user can switch to; the store opens it. */
interface IDatasetControlView {
    id: string;
    name: string;
    /** The header the view is listed under; views without one are listed under "System views". */
    group?: { id: string; name: string };
    /** Opened when the control has kept no view of its own. */
    default?: boolean;
    /** Opened when the control has kept no view, ahead of default. */
    requested?: boolean;
}

/** A view as it is opened, with what it sets up. */
type IDatasetControlResolvedView<TData = unknown> = IDatasetControlView & IDatasetControlViewDefinition<TData>;

/** A store for a control with one view: the provider as it is. */
interface IDatasetControlSingleViewStore {
    readonly provider: IDataProvider;
    getViews?: never;
    getView?: never;
    setDefaultView?: never;
}

/** A store for a control with views to switch between. */
interface IDatasetControlViewsStore<TData = unknown> {
    readonly provider: IDataProvider;
    getViews(): Promise<IDatasetControlView[]>;
    /** Sets the provider up for the view and returns its columns, with any totals or grouping. */
    getView(viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition<TData>>;
    /** Makes the view the user's default; left out when the host cannot keep one. */
    setDefaultView?(viewId: string): Promise<void>;
}

/** What the host gives a mount: its provider, and its views when it has them. */
type IDatasetControlStore<TData = unknown> = IDatasetControlSingleViewStore | IDatasetControlViewsStore<TData>;


/** The views the switcher's onLoad returns, and switching between them. */
interface IViewSwitcher {
    /** What reaches the switcher after it is built: the drawn adapter's latest parameters. */
    readonly services: IServiceRegistry<{ parameters: () => { enableSetDefault?: boolean } }>;
    /** The views of this mount, from the control's onLoad. */
    getViews(): IDatasetControlView[];
    /** undefined when the loaded view is not among the views. */
    getView(): IDatasetControlView | undefined;
    /** Loads the control for the view. */
    select(viewId: string): void;
    /** Whether the drawn adapter offers Set as default; throws while none is drawn. */
    isSetDefaultEnabled(): boolean;
    /** Whether the view can be made the user's default. */
    canSetDefault(viewId: string): boolean;
    /** Makes the view the user's default through the store. */
    setDefault(viewId: string): Promise<void>;
    readonly hooks: {
        /** The actions under the views. */
        readonly commands: IHookPoint<(commands: IUiCommand[]) => void>;
    };
}


/** A feature of the control, loaded on every mount; TName is its name in IDatasetControlModuleMap. */
interface IDatasetControlModule<TName extends string = string> {
    /** Unique within the control; what onLoad returns is provided under it, for datasetControl.modules. */
    name: string;
    /** Lower loads first; modules of the same priority load at the same time. Defaults to 0. */
    priority?: number;
    onLoad(datasetControl: any, context: IModuleLoadParameters): any;
    /** Called as the mount goes, with what onLoad returned. */
    onDestroy?(instance: any): void;
}

/** What a user view keeps of a column; the provider fills in the rest. */
type IUserQueryColumn = Pick<IColumn, 'name' | 'isHidden' | 'order' | 'visualSizeFactor' | 'grouping' | 'aggregation'>;

/** What a user view keeps. */
interface IUserQueryView<TData = unknown> {
    columns: IUserQueryColumn[];
    /** The related entities its columns come from. */
    linking?: ILinkEntityExposedExpression[];
    data?: TData;
}

/** A user view as the view switcher lists it. */
interface IUserQueryListItem {
    id: string;
    name: string;
    /** The user's default; it outranks the default of the control's own views. */
    default?: boolean;
    /** Opened when the control has kept no view, ahead of every default. */
    requested?: boolean;
}

/** Where the user's views are kept. */
interface IUserQueriesStore<TData = unknown> {
    /** The user's views, sorted as listed. */
    getViews(): Promise<IUserQueryListItem[]>;
    /** Sets the provider up for the view and returns what it keeps. */
    getView(viewId: string, provider: IDataProvider): Promise<IUserQueryView<TData>>;
    /** Saves a new view and returns its id. */
    createView(name: string, view: IUserQueryView<TData>): Promise<string>;
    updateView(viewId: string, view: IUserQueryView<TData>): Promise<void>;
    /** Marks the view as the user's default and clears the others; undefined clears them all. */
    setDefaultView?(viewId: string | undefined): Promise<void>;
    /** The views as records Manage views renames and deletes. */
    createManageProvider(): IDataProvider;
}

/** Which of the user views' commands the view switcher offers; each is on unless set to \`false\`. */
interface IUserQueriesCommands {
    enableSaveAsNewView?: boolean;
    /** Save changes, while a user view is shown. */
    enableSaveChanges?: boolean;
    enableManageViews?: boolean;
    /** Lets a user view be the default when the store has setDefaultView; off unless true. */
    enableSetDefault?: boolean;
}

/** The values saved with every user view, by key; extend it to save values of your own. */
interface IUserQuerySavedValueMap {
    sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[];
    filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null;
    [key: string]: unknown;
}


/** A Dataverse table the user's views are kept in. */
interface IDataverseUserQueriesTable {
    name: string;
    fieldMapping: { name: string; layout: string; returnedTypeCode: string; isDefault?: string; description?: string; recordId?: string };
}

interface ITalxisUserQueriesModuleParameters extends IUserQueriesCommands {
    /** The logical name of the entity the views are of. */
    entityName: string;
    /** Only the views of this record; only views of no record when left out. */
    recordId?: string;
    /** Only the views this owner owns. */
    ownerId?: string;
}

/** The user's views as TALXIS talxis_userquery records. */
declare const createTalxisUserQueriesModule: <TData>(parameters: ITalxisUserQueriesModuleParameters) => IDatasetControlModule;
/** The user's views as records of a Dataverse table, with their columns, linking and data as JSON in its layout column. */
declare const createDataverseUserQueriesModule: <TData>(parameters: ITalxisUserQueriesModuleParameters & { table: IDataverseUserQueriesTable }) => IDatasetControlModule;
/** User views kept in a Dataverse table; extend it to change how a view is written. */
declare class DataverseUserQueriesStore<TData = unknown> implements IUserQueriesStore<TData> {
    constructor(parameters: ITalxisUserQueriesModuleParameters & { table: IDataverseUserQueriesTable });
    getViews(): Promise<IUserQueryListItem[]>;
    getView(viewId: string, provider: IDataProvider): Promise<IUserQueryView<TData>>;
    createView(name: string, view: IUserQueryView<TData>): Promise<string>;
    updateView(viewId: string, view: IUserQueryView<TData>): Promise<void>;
    setDefaultView(viewId: string | undefined): Promise<void>;
    createManageProvider(): IDataProvider;
}


/** The user's own views: listed with the control's, and added and deleted through DatasetControl.UserQueries. */
declare const createUserQueriesModule: <TData>(parameters: {
    /** Makes the store the user's views are kept in. */
    createStore: (datasetControl: IDatasetControl<TData>) => IUserQueriesStore<TData>;
} & IUserQueriesCommands) => IDatasetControlModule;

/** The user's views kept in the browser's localStorage, with their columns and data as JSON. */
declare const createLocalStorageUserQueriesModule: <TData>(parameters: {
    /** The localStorage entry the views are kept in; one per control. */
    storageKey: string;
} & IUserQueriesCommands) => IDatasetControlModule;



/** rendering: the control is drawn while its parts finish; ready follows once they have. */
type RuntimeStatus = 'initializing' | 'rendering' | 'ready' | 'failed' | 'destroyed';

/** What every runtime raises over its one mount. */
interface IRuntimeEvents {
    /** failed means init or a promise it waited for threw; getError() holds what. */
    onStatusChanged: (status: RuntimeStatus) => void;
    /** The runtime asks the host to replace it with a new one. */
    onRemountRequested: () => void;
    onDestroyed: () => void;
}

type IEventSubscriber<TEvents> = { addEventListener<K extends keyof TEvents>(event: K, listener: TEvents[K]): () => void; removeEventListener<K extends keyof TEvents>(event: K, listener: TEvents[K]): void };

/** A runtime's lifecycle as the code using the runtime sees it. */
interface IRuntimeLifecycle {
    readonly events: IEventSubscriber<IRuntimeEvents>;
    getStatus(): RuntimeStatus;
    /** What init threw, while the status is failed. */
    getError(): unknown;
    isDestroyed(): boolean;
    /** Replaces the runtime with a new one; this one is destroyed. */
    remount(): void;
    /** Holds the status back from ready until the promise settles; a rejection fails the mount. */
    waitUntil(promise: Promise<unknown>): void;
}

/** Whether something the runtime runs is waited on. */
interface IRuntimeLoading {
    readonly events: IEventSubscriber<{ onLoadingChanged: (isLoading: boolean, message?: string) => void }>;
    /** Shows the loading until every caller has hidden it again; returns what hides it for this caller. */
    show(message?: string): () => void;
    isLoading(): boolean;
    /** The message of the latest caller still showing the loading. */
    getMessage(): string | undefined;
}

interface IRuntimeExecuteParameters {
    /** show defaults to true; message is drawn under the spinner. */
    loading?: { show?: boolean; message?: string };
    /** title titles the shown error; rethrow: false resolves undefined instead of throwing. */
    error?: { title?: string; rethrow?: boolean };
}

/** Runs operations that may throw, such as a consumer's code. */
interface IRuntimeExecutor {
    readonly events: IEventSubscriber<{ onExecuteFailed: (error: unknown, title?: string) => void }>;
    execute<T>(operation: () => T | Promise<T>, parameters: IRuntimeExecuteParameters & { error: { rethrow: false } }): Promise<T | undefined>;
    execute<T>(operation: () => T | Promise<T>, parameters?: IRuntimeExecuteParameters): Promise<T>;
}

/** One message of a notification bar. */
interface INotificationMessage {
    /** What the message says, drawn as HTML. */
    text: string;
    /** How the message is drawn; the most severe one sets the bar's type. */
    level: 'ERROR' | 'WARNING' | 'INFO' | 'SUCCESS';
    /** Shows a close button on the message that calls it. */
    onDismiss?: () => void;
    /** Adding a message with an id already there replaces that message in place. */
    id?: string;
}

interface IRuntimeNotificationsEvents {
    /** Fires when a message is added, replaced or removed. */
    onNotificationsChanged: () => void;
}

/** What the runtime has to tell the user, there while its notification bar is drawn. */
interface IRuntimeNotifications {
    readonly events: IEventSubscriber<IRuntimeNotificationsEvents>;
    /** Returns what removes this message. */
    add(message: INotificationMessage): () => void;
    /** Removes the message with this id. */
    remove(id: string): void;
    /** In the order they were added. */
    getMessages(): INotificationMessage[];
}

/** The messages a runtime's notification bar shows. */
declare class RuntimeNotifications implements IRuntimeNotifications {
    readonly events: IEventSubscriber<IRuntimeNotificationsEvents>;
    add(message: INotificationMessage): () => void;
    remove(id: string): void;
    getMessages(): INotificationMessage[];
}

/** The parts every runtime may have; a control's own map extends it. */
interface IRuntimePartMap {
    /** The notification bar, while one is drawn. */
    notifications: IRuntimeNotifications;
}

/** The parts drawn inside a runtime, each there only while it is drawn. */
type IRuntimeParts<TMap extends object> = Omit<IServiceRegistry<TMap>, 'destroy'>;

/** What every runtime offers the code that uses it. */
interface IRuntime {
    readonly lifecycle: IRuntimeLifecycle;
    /** What the runtime waits on; its host covers it with an overlay while shown. */
    readonly loading: IRuntimeLoading;
    /** Runs operations that may throw; its host shows their failures. */
    readonly executor: IRuntimeExecutor;
    execute: IRuntimeExecutor['execute'];
    /** The parts drawn inside the runtime, such as its notification bar. */
    readonly parts: IRuntimeParts<IRuntimePartMap>;
    /** The messages its notification bar shows; there from onSetup on, drawn or not. */
    readonly notifications: IRuntimeNotifications;
}

/** A feature a runtime loads on every mount. */
interface IRuntimeModule<TMap extends object, TName extends keyof TMap, THost> {
    /** Unique within the runtime; what onLoad returns is provided under it. */
    name: TName;
    /** Lower loads first; modules of the same priority load at the same time. Defaults to 0. */
    priority?: number;
    onLoad(host: THost, parameters: IModuleLoadParameters): TMap[TName] | Promise<TMap[TName]>;
    /** Called as the mount goes, with what onLoad returned. */
    onDestroy?(instance: TMap[TName]): void;
}

/** What every ribbon command has. */
interface IRibbonCommandIcon {
    /** A Fluent icon name. */
    name?: string;
    /** An image drawn in place of \`name\`. */
    url?: string;
    /** Drawn as the icon alone, with the label kept for the overflow menu and screen readers. */
    only?: boolean;
}

interface IRibbonCommandBase {
    /** Stable across loads. */
    id: string;
    label: string;
    tooltip?: string;
    icon?: IRibbonCommandIcon;
    /** The ribbon also disables an action while it runs. */
    disabled?: boolean;
}

/** A command the ribbon runs when clicked. */
interface IRibbonActionCommand extends IRibbonCommandBase {
    onExecute: () => Promise<void> | void;
    commands?: never;
}

/** A command that opens a menu of further commands. */
interface IRibbonMenuCommand extends IRibbonCommandBase {
    commands: IRibbonCommand[];
    onExecute?: never;
}

/** What the ribbon draws: a button that runs, or a menu. */
type IRibbonCommand = IRibbonActionCommand | IRibbonMenuCommand;

interface IRibbonEvents {
    /** The commands were loaded again, after init. */
    onCommandsChanged: () => void;
    onBeforeExecute: (command: IRibbonActionCommand) => void;
    onAfterExecute: (command: IRibbonActionCommand) => void;
}

/** The ribbon's commands, and which of them are running. */
interface IRibbon extends IRuntime {
    readonly events: IEventSubscriber<IRibbonEvents>;
    /** undefined until init finishes. */
    getCommands(): IRibbonCommand[] | undefined;
    isRunning(commandId: string): boolean;
    /** Loads the commands again in place; the latest call wins. */
    reload(): Promise<void>;
    readonly hooks: {
        /** Registers a hook over the commands, run after onLoad on every load; call reload to apply it now. A higher priority gets the later word. Returns what takes it back off. */
        readonly commands: IHookPoint<(commands: IRibbonCommand[]) => void>;
    };
}

/** The control's ribbon: its own commands and hooks, applied to the drawn ribbon on every load. */
interface IDatasetControlRibbon {
    readonly hooks: {
        /** The commands of every load of the drawn ribbon, after the control's own. */
        readonly commands: IHookPoint<(commands: IRibbonCommand[]) => void>;
    };
    /** What reaches the control's ribbon after it is built: the ribbon DatasetControl.Ribbon draws and the drawn adapter's latest parameters. */
    readonly services: IServiceRegistry<{ ribbon: IRibbon; parameters: () => { enableRefresh?: boolean; enableSave?: boolean; enableDiscard?: boolean } }>;
    /** Loads the drawn ribbon's commands again; resolves at once while none is drawn. */
    reload(): Promise<void>;
}

interface IRibbonProps {
    /** Called on init and on every reload(); the commands added through hooks.commands follow. */
    onLoad?: (ribbon: IRibbon) => IRibbonCommand[] | Promise<IRibbonCommand[]>;
    /** Which side the commands are drawn against; defaults to 'start'. */
    align?: 'start' | 'end';
    /** Put on the ribbon's box. */
    className?: string;
    /** Disables every command, menus included. */
    disabled?: boolean;
    /** Called with the runtime of each mount, before its init; add hooks and subscribe here. */
    onSetup?: (ribbon: IRibbon) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (ribbon: IRibbon) => void;
    components?: {
        /** The commands' bar. */
        commandBar?: Partial<IRibbonUiCommandBarComponents>;
        /** The shimmer that stands in for the commands until the first load finishes. */
        shimmer?: Partial<IRibbonUiShimmerComponents>;
    } & Partial<Omit<import('@talxis/base-controls').IRuntimeHostComponents, 'placeholder'>>;
}

/** Replacements for the ribbon's slots, and for the pieces inside it by name. */
type IRibbonComponents = NonNullable<IRibbonProps['components']>;

/** One mount's status, error and events; a runtime owns one, and the host drives it. */
declare const RuntimeLifecycle: typeof import('@talxis/base-controls').RuntimeLifecycle;
/** What a runtime is built on: its lifecycle, loading, executor, parts and modules. */
declare abstract class Runtime<TPartMap extends IRuntimePartMap = IRuntimePartMap, TModuleMap extends object = {}, THost = IRuntime> implements IRuntime {
    readonly lifecycle: IRuntimeLifecycle;
    readonly loading: IRuntimeLoading;
    readonly executor: IRuntimeExecutor;
    readonly execute: IRuntimeExecutor['execute'];
    readonly parts: IRuntimeParts<TPartMap>;
    readonly notifications: IRuntimeNotifications;
    /** The modules this mount loaded, by name. */
    get modules(): IServiceLocator<TModuleMap>;
    /** The modules to load on every mount, before onInit. */
    protected getModules(): IRuntimeModule<TModuleMap, keyof TModuleMap, THost>[];
    /** Prepares the control before it is drawn, once its modules have loaded. */
    protected abstract onInit(): Promise<void>;
    /** Releases what the runtime holds, after onDestroyed and its modules have gone. */
    protected abstract onDestroy(): void;
}
interface IProvidePartParameters {
    /** Provides the part after the commit, so React components observing it may set state. */
    afterCommit?: boolean;
}
/** Creates a part once and provides it on the nearest runtime, if any, while the calling component is mounted. */
declare function useProvidePart<TName extends keyof IRuntimePartMap, TPart extends IRuntimePartMap[TName]>(name: TName, create: () => TPart, parameters?: IProvidePartParameters): TPart;
/** Creates a part once and provides it on runtime while the calling component is mounted. */
declare function useProvidePart<TMap extends object, TName extends keyof TMap, TPart extends TMap[TName]>(runtime: { readonly parts: IRuntimeParts<TMap> } | undefined, name: TName, create: () => TPart, parameters?: IProvidePartParameters): TPart;
/** The runtime of the nearest RuntimeHost; for the control's own mount component only. */
declare const useRuntime: typeof import('@talxis/base-controls').useRuntime;

/** Subscribing to an emitter's events, without dispatching them. */
type IEventSubscriber<T> = {
    addEventListener<K extends keyof T>(event: K, listener: T[K]): () => void;
    removeEventListener<K extends keyof T>(event: K, listener: T[K]): void;
};

/** What the quick find part offers. */
interface IQuickFind {
    readonly events: IEventSubscriber<{ onQueryChanged: () => void }>;
    getQuery(): string;
    /** Edits the query without searching. */
    setQuery(query: string): void;
    /** The columns a search matches on; empty when the provider cannot search. */
    getColumns(): IColumn[];
    /** Whether the query starts with a wildcard, which searches slowly. */
    isLikeQuery(): boolean;
    search(): void;
    clear(): void;
}

/** Opens and closes the column editor. */
interface IEditColumns {
    readonly events: IEventSubscriber<{ onOpenChanged: () => void }>;
    isOpen(): boolean;
    /** Opens the editor over a copy of the provider's columns. */
    open(): void;
    /** Closes the editor and drops whatever was not saved. */
    close(): void;
    /** Asks about unsaved changes first, then writes the edit, closes the editor and remounts the control. */
    save(): Promise<void>;
    /** The edit in progress; there only while the editor is open. */
    getSession(): EditColumnsSession | undefined;
    readonly hooks: {
        /** Registers a hook over the commands at the top of the editor. */
        readonly commands: IHookPoint<(commands: ICommandBarItemProps[], session: EditColumnsSession) => void>;
        /** Registers a hook over each chosen column's commands, Remove first. */
        readonly columnCommands: IHookPoint<(commands: ICommandBarItemProps[], column: IColumn, session: EditColumnsSession) => void>;
    };
}

/** The edit the column editor holds while it is open. */
interface EditColumnsSession {
    readonly events: IEventSubscriber<{ onColumnsChanged: () => void }>;
    /** The chosen columns, in order. */
    getColumns(): IColumn[];
    /** The columns the picker offers, for the current scope. */
    getAvailableColumns(query?: string): Promise<IColumn[]>;
    /** Gives the chosen columns their current definitions, after the provider's columns changed. */
    refreshColumns(): Promise<void>;
    /** Adds the column first. */
    addColumn(column: IColumn): void;
    removeColumn(name: string): void;
    /** Moves the column to where targetName is. */
    moveColumn(name: string, targetName: string): void;
    /** Offers the columns of a related entity in the picker. */
    setScope(scope: IAvailableRelatedColumn): void;
}

/** Moves the provider between its pages. */
interface IPagination {
    readonly events: IEventSubscriber<{ onPagingChanged: () => void }>;
    getPageNumber(): number;
    /** How many pages there are; undefined when the provider does not count its records. */
    getPageCount(): number | undefined;
    /** Whether the provider stopped counting at its limit, so getPageCount is a lower bound. */
    isPageCountLimited(): boolean;
    isLoading(): boolean;
    canMovePrevious(): boolean;
    canMoveNext(): boolean;
    canMoveLast(): boolean;
    moveFirst(): void;
    movePrevious(): void;
    moveNext(): void;
    moveLast(): void;
    /** Loads the page, kept within the known pages; asks first when there are unsaved changes. */
    moveTo(pageNumber: number): void;
}

/** How many records a page holds, and which of them the page shows. */
interface IPageSizeSwitcher {
    readonly events: IEventSubscriber<{ onChanged: () => void }>;
    /** What reaches the switcher after it is built: the drawn adapter's latest parameters. */
    readonly services: IServiceRegistry<{ parameters: () => { pageSizes?: number[] } }>;
    getPageSize(): number;
    getPageSizes(): number[];
    isLoading(): boolean;
    setPageSize(pageSize: number): void;
    getRecordRange(): { first: number; last: string; total?: string };
}

/** The parts rendered inside the control, each there only while it is rendered. */
interface IDatasetControlPartMap extends IRuntimePartMap { }

/** The controls drawn inside the control, by key; each control adds its own entry. */
interface IDatasetControlControlMap {
    /** The grid in the body, while one is drawn. */
    grid: IGrid;
}

/** What the control keeps of a view's provider in the state store. */
interface IDatasetControlProviderState {
    columns: IColumn[];
    linking: ILinkEntityExposedExpression[];
    sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[];
    filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null;
    pageSize: number;
    pageNumber: number;
    searchQuery: string;
    selectedRecordIds: string[];
}

/** The side of the header or footer the part is in; undefined outside both regions. */
declare function useDatasetControlRegion(): 'start' | 'end' | undefined;
/** A module the control loaded, by name; throws when it was not given. */
declare function useDatasetControlModule(name: string): any;

/** Something a module draws in the DatasetControl. */
interface IDatasetControlSurface {
    key: string;
    onRender: () => JSX.Element | null;
}

type DatasetControlSurfacesHook = (surfaces: IDatasetControlSurface[]) => void;

/** The DatasetControl as its consumer drives it; a new one for every mount. */
interface IDatasetControl<TData = unknown> extends IRuntime {
    /** The parts rendered inside the control. */
    readonly parts: IRuntimeParts<IDatasetControlPartMap>;
    /** Switches between the views; there from onSetup on, drawn or not. */
    readonly viewSwitcher: IViewSwitcher;
    /** The ribbon's hooks and the drawn ribbon; there from onSetup on, drawn or not. */
    readonly ribbon: IDatasetControlRibbon;
    /** Searches the provider; there from onSetup on, drawn or not. */
    readonly quickFind: IQuickFind;
    /** Moves the provider between its pages; there from onSetup on, drawn or not. */
    readonly pagination: IPagination;
    /** Sets how many records a page holds; there from onSetup on, drawn or not. */
    readonly pageSizeSwitcher: IPageSizeSwitcher;
    /** Opens and saves the column editor; there from onSetup on, drawn or not. */
    readonly editColumns: IEditColumns;
    /** The modules the control loaded, by name. */
    readonly modules: { get(name: string): any; find(name: string): any; observe(name: string, callback: (module: any) => void | (() => void)): () => void };
    readonly hooks: {
        /** What the modules draw in the DatasetControl. */
        readonly surfaces: IHookPoint<DatasetControlSurfacesHook>;
    };
    /** What the control provides by key; observe provider to reach it before its first page loads. */
    readonly services: IServiceRegistry<{ provider: IDataProvider }>;
    /** The controls drawn inside the control, such as the grid; each is there only while it is drawn. */
    readonly controls: IServiceRegistry<IDatasetControlControlMap>;
    /** The provider shown; throws until onLoad has handed it over, so read it from onReady on. */
    readonly provider: IDataProvider;
    /** The store onLoad returned; throws until it has returned, so read it from onReady on. */
    readonly store: IDatasetControlStore<TData>;
    /** The views of this mount, from onLoad; empty before they loaded. */
    getViews(): IDatasetControlView[];
    /** Everything the modules draw in the control, in order. */
    getSurfaces(): IDatasetControlSurface[];
    /** The view the provider shown is for. */
    getViewId(): string | undefined;
    /** That view as it was resolved, with its columns and data. */
    getView(): IDatasetControlResolvedView<TData> | undefined;
    /** Loads the view on a new provider; asks first when there are unsaved changes. */
    loadView(viewId: string): Promise<void>;
    /** Loads the current view again on a new provider; asks first when there are unsaved changes. */
    reload(): Promise<void>;
    /** A label set's strings, as the LabelsProvider around the control gives them. */
    getLabels(set: ILabelSet): ILabels;
    getTheme(): ITheme;
}

interface IDatasetControlProps<TData = unknown> {
    /** The control's modules, each with a unique name; read on every mount. */
    modules?: IDatasetControlModule[];
    /** Returns the store the provider and views come from, behind the skeleton; called on every mount. */
    onLoad: (control: IDatasetControl<TData>) => IDatasetControlStore<TData> | Promise<IDatasetControlStore<TData>>;
    /** Whether the control destroys the provider when it lets it go, on unmount and reload; defaults to true. */
    destroyProviderOnUnmount?: boolean;
    children: React.ReactNode;
    /** '100%' fills the parent; the content's height when left out. */
    height?: string;
    className?: string;
    /** The key the control's state is kept under in the state store. */
    stateKey?: string;
    components?: { container?: Partial<IDatasetControlContainerComponents>; skeleton?: { onRender?: (props: any) => JSX.Element | null } } & Partial<Omit<IRuntimeHostComponents, 'container' | 'placeholder'>>;
    /** Called with the control of each mount, before its init; subscribe to its events here. */
    onSetup?: (control: IDatasetControl<TData>) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (control: IDatasetControl<TData>) => void;
}

/** One failure of execute, waiting to be dismissed. */
interface IRuntimeExecuteFailure {
    title: string;
    /** What the operation threw. */
    error: unknown;
}

/** Replacements for what the host draws itself. */
interface IRuntimeHostComponents {
    /** The box the host draws everything in. */
    container: Partial<IRuntimeHostUiContainerComponents>;
    /** What stands in for the runtime until it is ready. */
    placeholder: Partial<ILoadingBoundaryComponents>;
    /** What stands in for the runtime when its init failed or its UI threw. */
    mountError: Partial<IRuntimeMountErrorComponents>;
    /** What covers the ready runtime while its loading is shown. */
    loadingOverlay: Partial<ILoadingOverlayComponents>;
    /** How a failure of \`execute\` is shown. */
    executeError: Partial<IRuntimeHostExecuteErrorComponents>;
}
/** The replaceable pieces of the runtime's box. */
interface IRuntimeHostUiContainerComponents {
    /** The box the runtime is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}
/** The replaceable pieces of the loading boundary. */
interface ILoadingBoundaryComponents {
    /** Drawn in place of the children while loading; its \`children\` are the spinner and the text. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderSpinner: () => JSX.Element | null;
    onRenderText: (props: ILoadingBoundaryTextRenderProps) => JSX.Element | null;
}
/** The replaceable failure drawn in place of the runtime. */
interface IRuntimeMountErrorComponents {
    /** Draws the failure; an \`ErrorState\` by default. */
    onRender: (props: IRuntimeMountErrorRenderProps) => JSX.Element | null;
}
/** The replaceable pieces of the loading overlay. */
interface ILoadingOverlayComponents {
    /** What covers the children; its \`children\` are the spinner and the message. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderSpinner: () => JSX.Element | null;
    /** Drawn only when there is a message. */
    onRenderText: (props: ILoadingOverlayTextRenderProps) => JSX.Element | null;
}
interface IRuntimeHostExecuteErrorComponents {
    /** How the failures of \`execute\` are shown. */
    onRender: (props: IRuntimeHostUiErrorDialogProps) => JSX.Element | null;
}
/** The text beside the spinner. */
interface ILoadingBoundaryTextRenderProps {
    text: string;
}
/** What the failure drawn in place of the runtime is handed. */
interface IRuntimeMountErrorRenderProps {
    /** What went wrong. */
    title: string;
    details?: string;
    /** Set when there are details to open. */
    onOpenDetails?: () => void;
    /** Set when the runtime can be mounted again. */
    onRetry?: () => void;
}
/** What is being waited on. */
interface ILoadingOverlayTextRenderProps {
    className: string;
    text: string;
}
interface IRuntimeHostUiErrorDialogProps {
    /** Oldest first. */
    failures: IRuntimeExecuteFailure[];
    onDismiss: (failure: IRuntimeExecuteFailure) => void;
}

/** The replaceable pieces of the error message bar. */
interface IErrorMessageBarComponents {
    onRender: (props: IErrorMessageBarRenderProps) => JSX.Element | null;
    onRenderTitle: (props: IErrorMessageBarTitleRenderProps) => JSX.Element | null;
    /** The details and retry commands; an override can add its own. */
    onRenderCommands: (props: IErrorMessageBarCommandsRenderProps) => JSX.Element | null;
}
/** The bar. */
interface IErrorMessageBarRenderProps {
    className: string;
    /** The title. */
    children: React.ReactNode;
    /** Drawn at the bar's end: the commands. */
    actions: React.ReactNode;
}
/** The error, cut to one line and shown whole on hover. */
interface IErrorMessageBarTitleRenderProps {
    className: string;
    text: string;
}
/** What can be done about the error. */
interface IErrorMessageBarCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** A surface drawn next to an element or a point. */
interface IUiCalloutRenderProps {
    className: string;
    anchor: HTMLElement | React.RefObject<HTMLElement> | IUiPoint;
    children?: React.ReactNode;
    onDismiss?: () => void;
}
/** A point in the viewport. */
interface IUiPoint {
    left: number;
    top: number;
}


interface IDatasetControlContainerComponents { onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null }


/** Whether the nearest compact provider, such as the DatasetControl header, asks for compact parts; false outside one. */
declare const useCompact: () => boolean;
/** Marks the component as an item of the nearest WrapCompactProvider; removing one lets the rest try full size again. */
declare const useCompactItem: () => void;
/** Forces compact or full size on everything below it. */
declare const CompactContext: React.Context<boolean>;
/** A box that draws everything inside it compact once its content wraps past one line. */
declare const WrapCompactProvider: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element;
/** A box that draws everything inside it compact while it is at most maxCompactWidth pixels wide (479 by default). */
declare const BreakpointCompactProvider: (props: React.HTMLAttributes<HTMLDivElement> & { maxCompactWidth?: number }) => JSX.Element;
/** The header the component is inside of, or undefined outside one. */
declare const useDatasetControlHeader: () => {
    /** Hides everything in the header except the part calling it. */
    showOnly: () => void;
    /** Shows everything showOnly hid. */
    showAll: () => void;
} | undefined;
/** The DatasetControl the component is inside of; throws outside one. */
declare const useDatasetControl: <TData = unknown>() => IDatasetControl<TData>;


/** Which columns of a task record hold what the task grid works with. */
interface IFieldMapping {
    /** The lookup to the parent task, which makes the tree. */
    parentId: string;
    subject: string;
    /** The order among siblings, compared as text. */
    stackRank: string;
    /** 0 is active. */
    stateCode: string;
    startDate?: string;
    endDate?: string;
    /** The task's duration in minutes, as a duration column holds it. */
    duration?: string;
    percentComplete?: string;
}

/** What a task view starts the provider with, beside its columns and linking. */
interface ITaskViewData {
    sorting?: { name: string; sortDirection: number }[];
    filtering?: any;
    quickFindColumns?: string[];
    searchQuery?: string;
    /** Lists the matching tasks on their own, without the tree, until the user changes it. */
    isFlatList?: boolean;
}

/** A view of the tasks, user views included. */
type ITaskView = IDatasetControlResolvedView<ITaskViewData>;

/** Matches tasks against filters and quick find for columns whose values are kept apart from the tasks. */
interface ITaskColumnMatcher {
    isHandledColumn(columnName: string): boolean;
    /** Whether the task matches a filter condition on a handled column. */
    isMatchingCondition(record: IRecord, condition: ComponentFramework.PropertyHelper.DataSetApi.ConditionExpression): boolean;
    /** Whether the task's value in a handled quick find column matches the search query. */
    isMatchingSearch(record: IRecord, columnName: string, searchQuery: string): boolean;
}

/** Holds the tasks back from the tree until it settles, such as values a filter on the module's column reads. */
type TaskLoadWaiter = (params: { taskIds: string[] }) => Promise<void> | void;

/** What the task provider raises as its tree changes, ahead of any save. */
interface ITaskDataProviderEvents {
    /** Fires when tasks join the tree, before the store has created a new one. */
    onTasksCreated: (records: IRecord[], parentId?: string) => void;
    /** Fires when tasks leave the tree, deleted or never created. */
    onTasksDeleted: (taskIds: string[]) => void;
    /** Fires when a task is placed, before its move saves. */
    onTaskMoved: (params: { movingRecord: IRecord; targetRecord: IRecord; position: string; parentRecord?: IRecord; stackRank: string }) => void;
    /** Fires when tasks take new values in place, whatever changed them. */
    onTasksUpdated: (records: IRecord[]) => void;
    /** Fires when the editor the tasks were opened in outside the grid closes. */
    onEditorClosed: (taskIds: string[]) => void;
    /** Fires when the visible tree changes without new data. */
    onTreeChanged: () => void;
}

/** The tasks of one view, loaded at once and shown as a tree. */
interface ITaskDataProvider extends IDataProvider {
    readonly taskEvents: IEventSubscriber<ITaskDataProviderEvents>;
    getFieldMapping(): IFieldMapping;
    /** The columns quick find searches, by name. */
    setQuickFindColumns(columnNames: string[]): void;
    /** Reads the tasks with this column whatever the view shows; returns its unregistration. */
    addRequiredColumn(column: IColumn): () => void;
    /** Answers filters and quick find for the columns the matcher claims. */
    addColumnMatcher(matcher: ITaskColumnMatcher): () => void;
    /** Runs before every data load hands its tasks out, and is waited for. */
    addLoadWaiter(waiter: TaskLoadWaiter): () => void;
    /** Whether the current sorting, filtering or quick find reads the column. */
    isColumnQueried(columnName: string): boolean;
    /** Merges raw data into the loaded tasks by their primary id, keeping the user's unsaved edits, and redraws them. */
    updateTaskData(rawRecords: IRawRecord[]): void;
    /** Every loaded task, whatever the view shows. */
    getAllRecords(): IRecord[];
    getRecordTree(): IRecordTree;
    /** The task the tree is scoped to, if any. */
    getRootTaskId(): string | undefined;
    isRecordActive(recordId: string): boolean;
    areInactiveTasksHidden(): boolean;
    setInactiveTasksHidden(isHidden: boolean): Promise<void>;
    /** Shows a new task under parentId at once and has the store create it; null under a task not created yet. */
    createTask(parentId?: string, parameters?: { position?: TaskCreatePlacement; data?: { [columnName: string]: any } }): IRecord | null;
    /** Whether the task is shown but the store has not created it yet. */
    isTaskPending(taskId: string): boolean;
    /** Resolves false when the store dropped the task and rejects when it failed. */
    whenTaskCreated(taskId: string): Promise<boolean>;
    /** Adds the tasks create makes in the backend under parentId. */
    createTasksWith(parentId: string | undefined, create: (parameters: ITaskCreateParameters) => Promise<ITasksCreateResult | null>, options?: { position?: TaskCreatePlacement }): Promise<IRecord[] | null>;
    /** Places the task by setting its parent and rank, null when it cannot go there; saving it is up to you. */
    moveTask(movingTaskId: string, targetTaskId: string, position: 'above' | 'below' | 'child'): IRecord | null;
    /** Applies what the store reports the backend changed. */
    synchronize(): Promise<void>;
}

/** A new task's place among its siblings: at either end, or right before one of them. */
type TaskCreatePlacement = TaskCreatePosition | { before: string };

/** What a task store's load returns. */
interface ITaskLoadResult {
    /** Every task of the view, as plain rows. */
    rawData: IRawRecord[];
    /** PrimaryIdAttribute is required. */
    metadata: IMemoryProviderEntityMetadata;
    columns: IColumn[];
}
/** The task a store's createTask made. */
interface ITaskCreateResult {
    record: IRawRecord;
}
/** Tasks with no subtasks left to delete, with the whole tree they are in. */
interface ITaskDeleteParameters {
    taskIds: string[];
    tree: IRecordTree;
}
/** Which tasks a delete removed, and which it could not. */
type IDeleteTasksResult = { success: true; deletedTaskIds: string[] } | { success: false; deletedTaskIds: string[]; errors: { id: string; error: any }[] };
/** How opening the tasks went. */
type IOpenTasksResult = { success: true } | { success: false; errors: { id: string; error: any }[] };
/** The tasks the backend changed since the store last read them. */
interface ITaskChanges {
    updatedRecords: IRawRecord[];
}

/** The tree as the grid shows it, filtered and scoped. */
interface IRecordTreeView {
    /** The children drawn under a record in order, the top level without an argument. */
    getChildren(parentRecordId?: string | null): IRecord[];
    /** Whether the record matches the filter and quick find or is new since the view loaded. */
    isMatching(recordId: string): boolean;
    /** Every record the view shows, in the order it shows them. */
    getOrderedIds(): string[];
}

/** The whole tree, ignoring what the view hides. */
interface IRecordStructure {
    /** The children of a record in order, the top level without an argument. */
    getChildren(parentRecordId?: string | null): IRecord[];
    getParent(recordId: string): IRecord | null;
    /** The ids from the top down to the record itself. */
    getAncestorIds(recordId: string): string[];
    /** Every descendant, depth first, in order. */
    getDescendants(recordId: string): IRecord[];
    /** The records either side of this one among its siblings, leaving exclude out. */
    getNeighbours(recordId: string, options?: { exclude?: string }): { previous?: IRecord; next?: IRecord };
}

/** What the grid shows, and what is actually there. */
interface IRecordTree {
    readonly view: IRecordTreeView;
    readonly structure: IRecordStructure;
}

/** The ranks the task grid orders siblings by. */
declare class StackRank {
    /** A rank between two neighbours; with one, a step beyond it; with neither, the middle. */
    static between(previousRank?: string | null, nextRank?: string | null): string;
    static compare(previousRank?: string | null, nextRank?: string | null): number;
}
/** Where the task grid's hooks run, in the HOOK_PRIORITY.extension band after every grid module's. */
declare const TASK_GRID_PRIORITY: {
    readonly runtime: number;
    readonly tree: number;
    readonly splitSync: number;
    readonly columns: number;
    readonly templates: number;
    readonly gantt: number;
    readonly lookupManyMenu: number;
};
/** The column holding expand and collapse all in its header, and each task's row commands. */
declare const TASK_COMMANDS_COLUMN_KEY: string;
/** The column a task's ancestor names are written to, when a view has it. */
declare const PATH_COLUMN_NAME: string;
/** The Predecessors column the dependencies module adds. */
declare const PREDECESSORS_COLUMN_NAME: string;
/** The Successors column the dependencies module adds. */
declare const SUCCESSORS_COLUMN_NAME: string;
/** The Checklist column the checklist module adds. */
declare const TASK_CHECKLIST_COLUMN_NAME: string;

/** One mount of a TaskDatasetControl: what its modules provide on and its parts read. */

/** The task actions, each run with the grid loading and its error shown. */
interface ITaskActions {
    /** The created task, or null when creation is off or the user cancelled. */
    create(parentId?: string, options?: { position?: TaskCreatePlacement; data?: { [columnName: string]: any } }): Promise<IRecord | null>;
    /** Opens the tasks in an editor outside the grid, such as a form. */
    open(taskIds: string[]): Promise<any>;
    /** Confirms, deletes the tasks with their subtrees, and reports any it could not delete. */
    delete(taskIds: string[]): Promise<void>;
    /** true once moved, or null when it did not move. */
    move(taskId: string, targetTaskId: string, position: 'above' | 'below' | 'child'): Promise<true | null>;
    /** Opens the task, or the record its lookup points to when columnName is another column. */
    openRecord(reference: ComponentFramework.EntityReference, columnName?: string): Promise<void>;
    openRelatedRecord(reference: ComponentFramework.EntityReference, columnName: string): Promise<void>;
}

interface ITaskRuntime extends IRuntime {
    /** What reaches the runtime after it is built: provider once onLoad returned, taskTree while the grid is drawn. */
    readonly services: { get(key: string): any; find(key: string): any; observe(key: string, effect: (service: any) => void | (() => void)): () => void; has(key: string): boolean; provide(key: string, service: any, parameters?: { onDestroy?: (service: any) => void }): () => void };
    /** The tasks a save can reach, held as saving until it settles. */
    readonly savingChains: ITaskSavingChains;
    /** The toggles TaskGrid.DatasetControl.Settings shows. */
    readonly settings: ITaskSettings;
    /** The DatasetControl of this mount. */
    readonly datasetControl: IDatasetControl<ITaskViewData>;
    readonly pcfContext: IPcfContext;
    getProvider(): ITaskDataProvider;
    /** The view this mount loaded. */
    getView(): ITaskView | undefined;
    /** Every task action, run with the grid loading and its error shown. */
    readonly tasks: ITaskActions;
    isCreationEnabled(): boolean;
    isEditingEnabled(): boolean;
    isDeletionEnabled(): boolean;
    isFlatList(): boolean;
    setFlatList(isFlatList: boolean): void;
    getFieldMapping(): IFieldMapping;
    /** How many hours a day of a duration holds: the duration column's, else hoursPerDay, else 24. */
    getHoursPerDay(): number;
    /** Whether the task is closed to changes: the grid's record lock, or inactive while no grid is drawn. */
    isTaskLocked(taskId: string): boolean;
    /** Copies of the commands with every ribbon command UI hook applied, sub-menus included. */
    getRibbonCommands(commands: IUiCommand[]): IUiCommand[];
    /** Runs the operation with the grid loading, and shows its failure once. */
    execute<T>(operation: () => T | Promise<T>, options: IRuntimeExecuteParameters & { error: { rethrow: false } }): Promise<T | undefined>;
    execute<T>(operation: () => T | Promise<T>, options?: IRuntimeExecuteParameters): Promise<T>;
    readonly hooks: {
        /** Every item TaskGrid.DatasetControl.Ribbon draws, menus included. */
        readonly ribbonCommandUi: IHookPoint<(command: IUiCommand) => void>;
    };
}

/** The tasks a save can reach, held until the save and the sync after it settle. */
interface ITaskSavingChains {
    readonly events: IEventSubscriber<{ onChainsChanged: (taskIds: string[]) => void }>;
    /** Whether the task is in a chain whose save has started. */
    isTaskLocked(taskId: string): boolean;
    /** Whether the task is in a chain whose save has run long enough to show. */
    isTaskSaving(taskId: string): boolean;
    readonly hooks: {
        /** The tasks a change to one task moves. */
        readonly links: IHookPoint<(result: { linkedTaskIds: string[] }, parameters: { taskId: string }) => void>;
    };
    /** Runs a write other than a record save, holding the chain of the tasks it touches. */
    track<T>(taskIds: string[], operation: () => Promise<T>): Promise<T>;
}

interface IDatasetControlModuleMap {
    /** What runs the task grid inside the control. */
    taskRuntime: ITaskRuntime;
}

interface ITaskGridLoadResultBase {
    /** Where the tasks are kept, such as a MemoryTaskStore or a DataverseTaskStore. */
    store: ITaskStore;
    /** \`stateCode\` defaults to \`statecode\`. */
    fieldMapping: Omit<IFieldMapping, 'stateCode'> & { stateCode?: string };
    /** Scopes the tree to the subtree under this task, which the store has to load too. */
    rootTaskId?: string;
    /** Hours in a day of the duration column, unless its metadata says otherwise; 24 when left out. */
    hoursPerDay?: number;
}

/** What onLoad returns for a task grid with one view. */
interface ITaskGridSingleViewLoadResult extends ITaskGridLoadResultBase {
    getViews?: never;
    getView?: never;
    setDefaultView?: never;
}

/** What onLoad returns for a task grid with views to switch between. */
interface ITaskGridViewsLoadResult extends ITaskGridLoadResultBase {
    getViews(): Promise<IDatasetControlView[]>;
    /** Sets the task provider up for the view and returns its columns, with any totals or grouping. */
    getView(viewId: string, provider: ITaskDataProvider): Promise<IDatasetControlViewDefinition<ITaskViewData>>;
    /** Makes the view the user's default; left out when the host cannot keep one. */
    setDefaultView?(viewId: string): Promise<void>;
}

/** What a TaskDatasetControl's onLoad returns. */
type ITaskGridLoadResult = ITaskGridSingleViewLoadResult | ITaskGridViewsLoadResult;

/** The project the tasks belong to, as its store loads it. */
interface IProjectData<TData = { [key: string]: unknown }> {
    id: string;
    name?: string;
    /** The table the project lives in, for code that writes a lookup to it. */
    entityName?: string;
    startDate?: import('dayjs').Dayjs;
    endDate?: import('dayjs').Dayjs;
    /** What else the project carries, such as its own columns. */
    data?: TData;
}

/** The project module, registered as project: the project the tasks belong to. */
interface IProject<TData = { [key: string]: unknown }> {
    getId(): string;
    getName(): string | undefined;
    /** The table the project lives in, for code that writes a lookup to it. */
    getEntityName(): string | undefined;
    getStartDate(): import('dayjs').Dayjs | undefined;
    getEndDate(): import('dayjs').Dayjs | undefined;
    /** What else the project carries, such as its own columns. */
    getData(): TData | undefined;
}

/** Loads the project the tasks belong to; goes in TaskDatasetControl's modules. */
interface IProjectModule extends IDatasetControlModule { }

/** Where the project comes from. */
interface IProjectStore<TData = { [key: string]: unknown }> {
    /** Called on every mount, before the tasks load. */
    loadProject(): Promise<IProjectData<TData>>;
}

/** The project the tasks belong to, loaded on every mount and kept on the task runtime as project. */
declare const createProjectModule: <TData>(parameters: { createStore: (taskRuntime: ITaskRuntime) => IProjectStore<TData> }) => IProjectModule;
/** A project as a row of the \`projects\` table, its dates as ISO strings. */
interface IMemoryProject<TData = { [key: string]: unknown }> extends Omit<IProjectData<TData>, 'startDate' | 'endDate'> {
    startDate?: string;
    endDate?: string;
}
/** The project module for a project kept in the \`projects\` table you pass. */
declare const createMemoryProjectModule: <TData>(parameters: { projects: MemoryTable<IMemoryProject<TData>>; projectId: string }) => IProjectModule;


/** A toggle in TaskDatasetControl.Settings. */
interface ITaskGridSetting {
    key: string;
    label: string;
    isChecked: boolean;
    onChange: (isChecked: boolean) => void;
}

/** The toggles of TaskGrid.DatasetControl.Settings, as taskRuntime.settings. */
interface ITaskSettings {
    readonly hooks: {
        /** The toggles the menu shows. */
        readonly toggles: IHookPoint<(settings: ITaskGridSetting[]) => void>;
    };
    /** The toggles the menu shows for its props, after the hooks. */
    getSettings(props: { enableShowHierarchy?: boolean; enableHideInactiveTasks?: boolean }): ITaskGridSetting[];
}

interface ITaskGridProps extends Omit<IGridProps, 'modules'> {
    /** Read once, at mount; the task tree and the client-side row model are always added. */
    modules?: IGridModule[];
    /** How many levels of tasks open themselves while the view has none saved; read at mount. */
    defaultExpandedLevel?: number;
}

/** The replaceable pieces of the subject cell, by the part they belong to. */
interface ITaskGridTreeCellComponents extends IGridCellRendererComponents {
    /** The room that shows how deep in the tree the task is. */
    indent?: Partial<ITaskGridUiTreeCellIndentComponents>;
    /** The chevron that opens and closes the task. */
    toggle?: Partial<IGroupingUiToggleComponents>;
}
/** The replaceable pieces of a tree cell's indent. */
interface ITaskGridUiTreeCellIndentComponents {
    onRender: (props: ITaskGridUiTreeCellIndentRenderProps) => JSX.Element | null;
}
/** What a tree cell's indent is handed. */
interface ITaskGridUiTreeCellIndentRenderProps {
    className: string;
    /** How deep in the tree the task is. */
    level: number;
    /** Whether the chevron follows the indent. */
    hasToggle: boolean;
}

/** The replaceable pieces of the percent complete cell, by the part they belong to. */
interface ITaskGridPercentCompleteCellComponents extends IGridCellRendererComponents {
    /** The bar drawn while the cell is not being edited. */
    progress?: Partial<ITaskGridUiPercentCompleteCellProgressComponents>;
}
/** The replaceable pieces of the percent complete bar. */
interface ITaskGridUiPercentCompleteCellProgressComponents {
    onRender: (props: ITaskGridUiPercentCompleteRenderProps) => JSX.Element | null;
}
/** What the percent complete bar is handed. */
interface ITaskGridUiPercentCompleteRenderProps {
    className: string;
    /** From 0 to 100. */
    percent: number;
}

/** A label set's strings, as the nearest LabelsProvider gives them. */
declare const useLabels: (set: ILabelSet) => ILabels;
/** A label set whose keys translateLabels checks. */
interface ILabelSetOf<T extends { [key: string]: string }> extends ILabelSet {
    readonly defaults: T;
}
/** Declares a component's English strings, each under a key prefixed with the component's name. */
declare function defineLabels<T extends { [key: string]: string }>(defaults: T): ILabelSetOf<T>;
/** Translations of one set, with their keys checked against it. */
declare function translateLabels<T extends { [key: string]: string }>(set: ILabelSetOf<T>, strings: Partial<Record<keyof T & string, string>>): { [key: string]: string };
/** User views kept in localStorage; extend it to change how a view is written. */
declare class LocalStorageUserQueriesStore<TData = unknown> implements IUserQueriesStore<TData> {
    constructor(parameters: { storageKey: string });
    getViews(): Promise<IUserQueryListItem[]>;
    getView(viewId: string, provider: IDataProvider): Promise<IUserQueryView<TData>>;
    createView(name: string, view: IUserQueryView<TData>): Promise<string>;
    updateView(viewId: string, view: IUserQueryView<TData>): Promise<void>;
    setDefaultView(viewId: string | undefined): Promise<void>;
    createManageProvider(): IDataProvider;
}

/** The task runtime of the TaskDatasetControl around the component. */
declare const useTaskRuntime: () => ITaskRuntime;
/** Provides the strings of every component mounted below it, by label key. */
declare const LabelsProvider: (props: { labels: { [key: string]: string }; children: React.ReactNode }) => JSX.Element;
/** Provides the PCF context below it; userSettings set the language and formatting outside a hosted PCF control. */
declare const PcfContextProvider: (props: { userSettings?: { lcid?: number; formatInfoCultureName?: string }; children?: React.ReactNode }) => JSX.Element;
/** Gives a tree the PCF context, state store, theme and strings every control needs. */
declare const App: (props: { userSettings?: { lcid?: number; formatInfoCultureName?: string }; stateStore?: IStateStore; labels?: { [key: string]: string }; appTheme?: ITheme; className?: string; children?: React.ReactNode }) => JSX.Element;
/** The Czech translation of every label. */
declare const CZECH_LABELS: { [key: string]: string };

/** Lets the task grid's cells be edited, saving each edit straight away. */
declare function createTaskEditingModule(): IGridModule;
/** Moves tasks by dragging their rows: between rows, sideways between levels, or onto another task; not in a flat list. */
declare const createTaskDraggingModule: () => IDatasetControlModule;

/** Where custom column definitions and values are kept. */
interface ICustomColumnsStore {
    loadColumns(): Promise<IColumn[]>;
    loadValues(taskIds: string[]): Promise<Map<string, IRawRecord>>;
    saveValue(record: IRecord, column: IColumn, value: unknown): Promise<any>;
    createColumn(): Promise<string | null>;
    updateColumn(columnName: string): Promise<string | null>;
    deleteColumn(columnName: string): Promise<string | null>;
}

/** The user's own task columns, loaded on every mount before the tasks. */
declare const createCustomColumnsModule: (parameters: {
    createStore: (taskRuntime: ITaskRuntime) => ICustomColumnsStore;
    /** The Add custom column command in Edit columns. */
    enableCreation?: boolean;
    /** The edit command on each custom column in Edit columns. */
    enableEditing?: boolean;
    /** The delete command on each custom column in Edit columns. */
    enableDeletion?: boolean;
}) => IDatasetControlModule;

/** What a custom column is. */
interface ICustomColumnDefinition {
    displayName: string;
    dataType: string;
    isRequired?: boolean;
    /** Decimal places, for a decimal or currency column. */
    precision?: number;
    /** The labels of a choice column's options, in order. */
    options?: string[];
}

/** A custom column as its table keeps it. */
interface ICustomColumnRow extends ICustomColumnDefinition {
    /** The column's name; the store adds the custom column suffix where it is missing. */
    name: string;
    /** Orders the columns; a seeded row without it comes first. */
    createdOn?: number;
}

/** One task's custom column values. */
interface ICustomColumnValuesRow {
    taskId: string;
    values: IRawRecord;
}

/** The user's own task columns kept in the columns and values tables you pass; a new one is a sample text column. */
declare const createMemoryCustomColumnsModule: (parameters: {
    /** Keyed by name. */
    columns: MemoryTable<ICustomColumnRow>;
    /** Keyed by taskId. */
    values: MemoryTable<ICustomColumnValuesRow>;
    enableCreation?: boolean;
    enableDeletion?: boolean;
}) => IDatasetControlModule;

/** How a lookup-many column draws its records. */
type LookupManyAppearance =
    | { type: 'plain' }
    | { type: 'colorful'; /** The record field holding each pill's colour; color when left out. */ colorPropertyName?: string }
    | { type: 'people'; /** The record field holding each person's picture; imageurl when left out. */ imageUrlPropertyName?: string };

/** One lookup-many column, as the module's columns maps it. */
interface ILookupManyColumn {
    displayName: string;
    /** The entity the column's records are of. */
    entityName: string;
    /** Plain when left out. */
    appearance?: LookupManyAppearance;
}

/** What a lookup-many module is handed to create a column's options provider. */
interface ILookupManyOptionsParameters<TColumn extends ILookupManyColumn = ILookupManyColumn> {
    /** Missing when the records are offered for a filter. */
    record?: IRecord;
    column: IColumn;
    /** What the module's columns maps the column to. */
    settings: TColumn;
    taskRuntime: ITaskRuntime;
}

/** Where lookup-many values are kept. */
interface ILookupManyStore<TColumn extends ILookupManyColumn = ILookupManyColumn> {
    /** Every mapped column's references of these tasks, by task id and column name. */
    loadValues(taskIds: string[]): Promise<Map<string, { [columnName: string]: ComponentFramework.EntityReference[] }>>;
    saveValue(taskId: string, columnName: string, value: ComponentFramework.EntityReference[]): Promise<void>;
    /** A provider over the records the column can take; undefined leaves the cell read-only. */
    createOptionsProvider(parameters: ILookupManyOptionsParameters<TColumn>): IDataProvider | undefined;
}

/** The task columns in columns, drawn as pills and picked in a pop-out editor. */
declare const createLookupManyModule: <TColumn extends ILookupManyColumn>(parameters: {
    /** The lookup-many columns by name. */
    columns: { [columnName: string]: TColumn };
    createStore: (taskRuntime: ITaskRuntime) => ILookupManyStore<TColumn>;
}) => IDatasetControlModule;

/** The records of one entity a memory lookup-many column picks from. */
interface IMemoryLookupManySource {
    records: MemoryTable<IRawRecord>;
    metadata: IMemoryProviderEntityMetadata;
    columns: IColumn[];
}

/** A task's references, by column name; the row of the \`values\` table. */
interface IMemoryLookupManyValues {
    taskId: string;
    values: { [columnName: string]: ComponentFramework.EntityReference[] };
}

/** Lookup-many columns over records and references kept in the tables you pass. */
declare const createMemoryLookupManyModule: (parameters: {
    /** The sources by entity name, matched against each column's entityName. */
    sources: { [entityName: string]: IMemoryLookupManySource };
    columns: { [columnName: string]: ILookupManyColumn };
    /** The tasks' references, keyed by taskId. */
    values: MemoryTable<IMemoryLookupManyValues>;
    components?: ILookupManyComponents;
}) => IDatasetControlModule;

/** One Dataverse lookup-many column: the relationship it is reached through, and what it offers. */
interface IDataverseLookupManyColumn extends ILookupManyColumn {
    /** Either side's navigation property of the 1:N or N:N relationship. */
    navigationPropertyName: string;
    /** The related records' columns to read, comma separated. */
    select?: string;
    /** Set when the relationship goes through an intersection entity of your own. */
    customIntersection?: { navigationPropertyName: string };
    /** Liquid FetchXML over task, project and hostRecord for the records offered. */
    fetchXml: string;
}

/** Lookup-many columns of Dataverse tasks, loaded and saved through their relationships. */
declare const createDataverseLookupManyModule: (parameters: {
    columns: { [columnName: string]: IDataverseLookupManyColumn };
    /** The record the grid sits on, as hostRecord in a column's FetchXML. */
    hostRecord?: any;
}) => IDatasetControlModule;

/** The people, tags and teams the sample tasks' lookup-many columns pick from. */
declare const LOOKUP_MANY_SOURCES: { [entityName: string]: { records: MemoryTable<IRawRecord>; metadata: IMemoryProviderEntityMetadata; columns: IColumn[] } };
/** The sample tasks' lookup-many columns, as the module maps them. */
declare const LOOKUP_MANY_COLUMNS: { [columnName: string]: ILookupManyColumn };
/** The lookup-many columns as a view names them. */
declare const LOOKUP_MANY_VIEW_COLUMNS: IColumn[];
/** The sample tasks' lookup-many references, as rows of a \`values\` table. */
declare const LOOKUP_MANY_VALUES: IMemoryLookupManyValues[];
/** Moves the tasks' lookup-many references out of the records, as rows of a \`values\` table. */
declare const takeLookupManyValues: (tasks: IRawRecord[]) => IMemoryLookupManyValues[];

/** A task to create, with the tasks to create under it. */
interface ICreateTaskTree {
    data?: { [columnName: string]: any };
    children?: ICreateTaskTree[];
}

/** A template: its own task, named after it, with the tasks under it. */
interface ITemplate {
    name: string;
    tree: ICreateTaskTree;
}

/** Where among its parent's children a new task goes. */
type TaskCreatePosition = 'first' | 'last';

/** Where a new task lands, and what it starts with. */
interface ITaskCreateParameters {
    /** None for the top level. */
    parentRecord?: IRecord;
    /** Resolved by the provider; the store saves it as is. */
    stackRank: string;
    /** Column values the task starts with. */
    data?: { [columnName: string]: any };
    /** The id of a single task the grid already shows. */
    taskId?: string;
}

/** Where a template's tasks go: the template, and where its own task lands. */
interface ITemplateTasksCreateParameters extends Omit<ITaskCreateParameters, 'data'> {
    templateId: string;
}

/** The tasks a backend created at once, with what else it changed. */
interface ITasksCreateResult {
    /** Every task created, subtasks included. */
    records: IRawRecord[];
}

/** Where templates are kept, and what creates tasks from them. */
interface ITemplatesStore {
    /** A provider over the templates, searched by the picker; made each time it opens. */
    createTemplatesProvider(): IDataProvider;
    /** The tasks created, or null when there were none or the user cancelled. */
    createTasks(params: ITemplateTasksCreateParameters): Promise<ITasksCreateResult | null>;
    /** Without it, tasks cannot be saved as templates. */
    createTemplate?(template: ITemplate): Promise<void>;
}

/** Offers New, From template and Save as template in the ribbon, and From template on each row. */
declare const createTemplatesModule: (parameters: { createStore: (taskRuntime: ITaskRuntime) => ITemplatesStore }) => IDatasetControlModule;

/** One task of a memory template, with its subtree. */
interface IMemoryTemplateTask {
    /** Column values of the task; its id, parent and position are always the grid's. */
    data?: { [columnName: string]: unknown };
    children?: IMemoryTemplateTask[];
}

/** The template's own task, named after it, with its subtree. */
interface IMemoryTemplate extends IMemoryTemplateTask {
    id: string;
    name: string;
}

/** Task templates kept in the \`templates\` table, creating their tasks in the \`tasks\` table. */
declare const createMemoryTemplatesModule: (parameters: { tasks: MemoryTable<IRawRecord>; templates: MemoryTable<IMemoryTemplate>; components?: ITemplatesComponents }) => IDatasetControlModule;

/** The sample templates: a bug fix, a feature and a research spike. */
declare const TEMPLATES: IMemoryTemplate[];

/** One item of a task's checklist. */
interface ITaskChecklistItem {
    id: string;
    name: string;
    isCompleted: boolean;
}

/** Where checklist items are kept. */
interface ITaskChecklistStore {
    /** The items of these tasks, by task id; a task with none may be left out. */
    loadItems(taskIds: string[]): Promise<Map<string, ITaskChecklistItem[]>>;
}

/** Each task's checklist progress as done/total, in a column Edit columns offers. */
declare const createTaskChecklistModule: (parameters: { createStore: (taskRuntime: ITaskRuntime, checklist: any) => ITaskChecklistStore }) => IDatasetControlModule;
/** A checklist item with the task it belongs to; the row of the \`items\` table. */
interface IMemoryTaskChecklistItem extends ITaskChecklistItem {
    taskId: string;
}
/** Checklists kept in the \`items\` table you pass. */
declare const createMemoryTaskChecklistModule: (parameters: { items: MemoryTable<IMemoryTaskChecklistItem>; reloadOnEditorClosed?: boolean; components?: ITaskChecklistComponents }) => IDatasetControlModule;
/** Checklists stored as JSON on each TALXIS task. */
declare const createTalxisTaskChecklistModule: (parameters?: {}) => IDatasetControlModule;

/** The checklist items of the sample tasks, each with its taskId. */
declare const CHECKLIST_ITEMS: IMemoryTaskChecklistItem[];
/** The checklist column as a view lists it. */
declare const CHECKLIST_COLUMN: IColumn;
/** Checklists for generated tasks, ticked as far as each task's progress. */
declare const createChecklistItems: (tasks: IRawRecord[]) => IMemoryTaskChecklistItem[];

/** How the two tasks of a dependency relate in time. */
type TaskDependencyType = 'finishToStart' | 'startToStart' | 'finishToFinish' | 'startToFinish';

/** A dependency between two tasks. */
interface ITaskDependency {
    id: string;
    /** The task that comes first. */
    predecessorTaskId: string;
    successorTaskId: string;
    type: TaskDependencyType;
}

/** Where dependencies are kept; a read-only one throws from the writes. */
interface ITaskDependenciesStore {
    /** The dependencies touching any of these tasks, at either end. */
    loadDependencies(taskIds: string[]): Promise<ITaskDependency[]>;
    createDependency(dependency: Omit<ITaskDependency, 'id'>): Promise<ITaskDependency>;
    updateDependency(dependency: ITaskDependency): Promise<void>;
    deleteDependency(dependencyId: string): Promise<void>;
}

/** A Dataverse table of dependencies: two task lookups and an option set of the type. */
interface IDataverseDependenciesSchema {
    entityName: string;
    predecessorAttribute: string;
    successorAttribute: string;
    typeAttribute: string;
    dependencyTypeCodes: Record<number, TaskDependencyType>;
}

/** Holds the tasks' dependencies and shows their counts in the Predecessors and Successors columns. */
declare const createDependenciesModule: (parameters: { createStore: (taskRuntime: ITaskRuntime, dependencies: any) => ITaskDependenciesStore }) => IDatasetControlModule;
/** Dependencies kept in the \`dependencies\` table you pass. */
declare const createMemoryDependenciesModule: (parameters: { dependencies: MemoryTable<ITaskDependency>; reloadOnEditorClosed?: boolean; components?: IDependenciesComponents }) => IDatasetControlModule;
/** Dependencies kept in a Dataverse table of two task lookups and a type. */
declare const createDataverseDependenciesModule: (parameters: IDataverseDependenciesSchema) => IDatasetControlModule;
/** Dependencies kept in TALXIS's task dependency table. */
declare const createTalxisDependenciesModule: (parameters?: {}) => IDatasetControlModule;

/** The dependencies of the sample tasks. */
declare const DEPENDENCIES: ITaskDependency[];
/** The dependency columns as a view lists them. */
declare const DEPENDENCY_COLUMNS: IColumn[];
/** Each task waiting on its previous sibling, under every other parent. */
declare const createDependencies: (tasks: IRawRecord[]) => ITaskDependency[];
/** Where dependencies are kept. */
type IDependenciesStore = ITaskDependenciesStore;

/** The ids the dataset providers reserve, such as the ending of every custom column's name. */
declare const DatasetConstants: { CUSTOM_COLUMN_NAME_SUFFIX: string; [name: string]: unknown };

/** Props for {@link LookupManyUiPill}. */
interface ILookupManyUiPillProps {
    reference: ComponentFramework.EntityReference;
    /** Opens the record, plain text without it. */
    onOpen?: (reference: ComponentFramework.EntityReference) => void;
    /** Removes the record, no remove button without it. */
    onRemove?: (reference: ComponentFramework.EntityReference) => void;
    /** The remove button's accessible name. */
    removeText?: string;
    /** The colour it is tinted with, the theme's neutral one by default. */
    color?: string;
    className?: string;
    /** The pieces of the option tag it is drawn as. */
    components?: Partial<IFieldOptionSetComponents>;
}
/** The replaceable pieces of an option tag. */
interface IFieldOptionSetComponents {
    onRender: (props: IFieldOptionSetRenderProps) => JSX.Element | null;
    onRenderLabel: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}
/** The tag. */
interface IFieldOptionSetRenderProps {
    className: string;
    /** The colour it is tinted with. */
    color: string;
    /** The label. */
    children: React.ReactNode;
}
/** The replaceable parts of what the lookup-many columns draw, by the piece they belong to. */
interface ILookupManyComponents {
    /** The records in a cell. */
    cell?: Partial<ILookupManyUiPillsComponents>;
    /** The picker a cell is edited in. */
    editor?: Partial<ILookupManyUiSelectComponents>;
    /** The box the editor pops out in over the cell. */
    editorPopup?: Partial<ILookupManyUiEditorPopupComponents>;
    /** A column's filter callout. */
    filter?: Partial<ILookupManyUiFilterComponents>;
}
/** The replaceable pieces of {@link LookupManyPills}. */
interface ILookupManyUiPillsComponents {
    onRender: (props: ILookupManyUiPillsRenderProps) => JSX.Element | null;
    /** One record, also the ones listed under the overflow. */
    onRenderPill: (props: ILookupManyUiPillProps) => JSX.Element;
    onRenderOverflow: (props: ILookupManyUiPillsOverflowRenderProps) => JSX.Element | null;
    /** What the records under the overflow are listed in. */
    onRenderOverflowList: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}
/** The replaceable pieces of {@link LookupManySelect}. */
interface ILookupManyUiSelectComponents {
    onRender: (props: ILookupManyUiSelectRenderProps) => JSX.Element | null;
    /** One picked record, handed \`onRemove\`. */
    onRenderPill: (props: ILookupManyUiPillProps) => JSX.Element;
    /** One offered record's content. */
    onRenderOption: (props: ILookupManyUiSelectOptionRenderProps) => JSX.Element;
}
/** The replaceable pieces of {@link LookupManyEditorPopup}. */
interface ILookupManyUiEditorPopupComponents {
    onRender: (props: ILookupManyUiEditorPopupRenderProps) => JSX.Element | null;
}
/** The replaceable pieces of {@link LookupManyFilter}. */
interface ILookupManyUiFilterComponents {
    /** Holds the operator, the value and the buttons. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderOperator: (props: ILookupManyUiFilterOperatorRenderProps) => JSX.Element | null;
    /** Holds what the operator compares with. */
    onRenderValue: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text compared with, for operators that compare with text. */
    onRenderText: (props: ILookupManyUiFilterTextRenderProps) => JSX.Element | null;
    /** The callout the filter is drawn in. */
    callout?: Partial<IFilteringUiCalloutComponents>;
    /** The picker of the records compared with. */
    select?: Partial<ILookupManyUiSelectComponents>;
    /** Apply and Clear. */
    buttons?: Partial<ILookupManyUiFilterButtonsComponents>;
}
/** What the pills' root is handed. */
interface ILookupManyUiPillsRenderProps {
    className: string;
    /** The element measured for how many pills fit. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
}
/** What the \`+N\` of the records that do not fit is handed. */
interface ILookupManyUiPillsOverflowRenderProps {
    className: string;
    count: number;
    /** The records it stands for, shown when pointed at; absent while it is measured. */
    list?: JSX.Element | null;
}
/** What the picker is handed. */
interface ILookupManyUiSelectRenderProps {
    value: ComponentFramework.EntityReference[];
    disabled?: boolean;
    autoFocus?: boolean;
    placeholder: string;
    /** What the search starts with. */
    defaultSearchQuery?: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** Draws as a field whose records open in a popup over the page. */
    isMenuPopup: boolean;
    /** Returns the records matching what the user typed. */
    search: (query: string) => Promise<ComponentFramework.EntityReference[]>;
    /** Gives the record's id, the same for a picked and an offered record. */
    getId: (reference: ComponentFramework.EntityReference) => string;
    onChange: (value: ComponentFramework.EntityReference[]) => void;
    /** Draws a picked record. */
    renderPill: (reference: ComponentFramework.EntityReference, disabled: boolean) => React.ReactNode;
    /** Draws an offered record's content. */
    renderOption: (reference: ComponentFramework.EntityReference) => React.ReactNode;
}
/** What an offered record's content is handed. */
interface ILookupManyUiSelectOptionRenderProps {
    reference: ComponentFramework.EntityReference;
    text: string;
}
/** What the popup is handed. */
interface ILookupManyUiEditorPopupRenderProps {
    className: string;
    /** What the popup is sized and moved by. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}
/** What the operator picker is handed. */
interface ILookupManyUiFilterOperatorRenderProps {
    /** What the default field control is drawn with. */
    context: any;
    operators: { value: number; label: string }[];
    operator: number;
    onChange: (operator: number) => void;
}
/** What the text the operator compares with is handed. */
interface ILookupManyUiFilterTextRenderProps {
    /** What the default field control is drawn with. */
    context: any;
    text: string;
    onChange: (text: string) => void;
}
/** The replaceable pieces of the filter's buttons. */
interface ILookupManyUiFilterButtonsComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderApplyButton: (props: ILookupManyUiFilterApplyButtonRenderProps) => JSX.Element | null;
    onRenderClearButton: (props: ILookupManyUiFilterClearButtonRenderProps) => JSX.Element | null;
}
/** What the apply button is handed. */
interface ILookupManyUiFilterApplyButtonRenderProps {
    text: string;
    onApply: () => void;
}
/** What the clear button is handed. */
interface ILookupManyUiFilterClearButtonRenderProps {
    text: string;
    disabled: boolean;
    onClear: () => void;
}
/** The replaceable parts of what the templates draw, by the piece they belong to. */
interface ITemplatesComponents {
    /** The box the selector is drawn in, in the New and row add menus. */
    selector?: Partial<ITemplatesUiRecordSelectorFrameComponents>;
    /** The templates offered in the selector. */
    list?: Partial<ITemplatesUiRecordSelectorListComponents>;
}
/** The replaceable pieces of {@link RecordSelectorFrame}. */
interface ITemplatesUiRecordSelectorFrameComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}
/** The replaceable pieces of {@link RecordList}. */
interface ITemplatesUiRecordSelectorListComponents {
    onRender: (props: ITemplatesUiRecordListRenderProps) => JSX.Element | null;
    /** What picks one record. */
    onRenderRecord: (props: ITemplatesUiRecordListRecordRenderProps) => JSX.Element | null;
}
/** What the list is handed. */
interface ITemplatesUiRecordListRenderProps {
    className: string;
    recordCount: number;
    recordHeight: number;
    height: number;
    width: number;
    /** Draws the record at \`index\`, placed by \`style\` in the virtualized list. */
    renderRecord: (index: number, style: React.CSSProperties) => React.ReactNode;
}
/** What one record is handed. */
interface ITemplatesUiRecordListRecordRenderProps {
    className: string;
    /** Where the virtualized list places it. */
    style: React.CSSProperties;
    text?: string;
    iconName?: string;
    onSelect: () => void;
}
/** The replaceable parts of what the checklist draws, by the piece they belong to. */
interface ITaskChecklistComponents {
    /** The progress in a checklist cell. */
    progress?: Partial<ITaskChecklistUiProgressComponents>;
}
/** The replaceable pieces of {@link ChecklistProgress}. */
interface ITaskChecklistUiProgressComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderIcon: (props: ITaskChecklistUiProgressIconRenderProps) => JSX.Element | null;
    /** Such as \`2/5\`. */
    onRenderText: (props: ITaskChecklistUiProgressTextRenderProps) => JSX.Element | null;
}
/** What the icon is handed. */
interface ITaskChecklistUiProgressIconRenderProps {
    className: string;
    /** Whether every item is done. */
    isCompleted: boolean;
}
/** What the text is handed. */
interface ITaskChecklistUiProgressTextRenderProps {
    className: string;
    completedCount: number;
    totalCount: number;
}
/** The replaceable parts of what the dependencies draw, by the piece they belong to. */
interface IDependenciesComponents {
    /** The count in a Predecessors or Successors cell. */
    count?: Partial<IDependenciesUiCountComponents>;
}
/** The replaceable pieces of {@link DependencyCount}. */
interface IDependenciesUiCountComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderIcon: (props: IDependenciesUiCountIconRenderProps) => JSX.Element | null;
    /** Points down for predecessors and up for successors. */
    onRenderArrow: (props: IDependenciesUiCountArrowRenderProps) => JSX.Element | null;
    onRenderCount: (props: IDependenciesUiCountCountRenderProps) => JSX.Element | null;
}
/** What the link icon is handed. */
interface IDependenciesUiCountIconRenderProps {
    className: string;
}
/** What the arrow is handed. */
interface IDependenciesUiCountArrowRenderProps {
    className: string;
    direction: 'predecessors' | 'successors';
}
/** What the number is handed. */
interface IDependenciesUiCountCountRenderProps {
    className: string;
    count: number;
}


/** Where the tasks come from and how changing them is persisted. */
interface ITaskStore {
    /** Loads every task of the view the provider was created for. */
    load(provider: ITaskDataProvider): Promise<ITaskLoadResult>;
    /** The columns Edit columns offers, of \`options.entityName\` when given. */
    getAvailableColumns(options?: IAvailableColumnOptions): Promise<IColumn[]>;
    getAvailableRelatedColumns(): Promise<IAvailableRelatedColumn[]>;
    /** Creates the task the grid already shows under \`parameters.taskId\`, or \`null\` to drop it. */
    createTask(parameters: ITaskCreateParameters): Promise<ITaskCreateResult | null>;
    /** Whether a task may be deleted. */
    canDeleteTask?(task: IRecord): boolean;
    /** Called level by level, deepest first; \`null\` when the user cancelled. */
    deleteTasks(parameters: ITaskDeleteParameters): Promise<IDeleteTasksResult | null>;
    /** Saves what changed on the task, its parent and rank included. */
    saveTask(task: IRecord): Promise<IRecordSaveOperationResult>;
    /** Opens the tasks in an editor outside the grid, \`null\` when nothing changed. */
    openTasks(taskIds: string[]): Promise<IOpenTasksResult | null>;
    /** Opens the record a task's lookup points to. */
    openRelatedRecord(reference: ComponentFramework.EntityReference, columnName: string): Promise<void>;
    /** What the backend changed since the store last read its tasks. */
    synchronize?(): Promise<ITaskChanges>;
}

/** One table of plain rows, kept by whoever creates it and read by the memory stores it is given. */
declare class MemoryTable<TRow extends object> {
    /** Rows are copied in and out, so no one holds the table's own. */
    constructor(parameters: { idKey: keyof TRow & string; rows?: TRow[] });
    getRow(id: string): TRow | undefined;
    /** Every row, or the ones predicate keeps, as plain data. */
    getRows(predicate?: (row: TRow) => boolean): TRow[];
    insert(rows: TRow[]): void;
    update(id: string, values: Partial<TRow>): void;
    delete(ids: string[]): void;
}

/** Tasks kept in a \`MemoryTable\`; opening one, or a record a lookup points to, shows an alert. */
declare class MemoryTaskStore implements ITaskStore {
    constructor(parameters: { taskRuntime: ITaskRuntime; tasks: MemoryTable<IRawRecord>; metadata: IMemoryProviderEntityMetadata; columns: IColumn[] });
}
interface MemoryTaskStore extends ITaskStore { }

/** The sample tasks: 137 tasks over seven projects. */
declare const TASKS: IRawRecord[];
/** Builds a deterministic tree of count tasks up to eight levels deep, with uneven branching. */
declare const createStressTasks: (count: number) => IRawRecord[];
declare const TASK_COLUMNS: IColumn[];
declare const TASK_METADATA: IMemoryProviderEntityMetadata;
/** Every task column, with the ones not named hidden. */
declare const getTaskColumns: (...visibleColumnNames: string[]) => IColumn[];
/** The sample tasks starting in the morning and due in the afternoon, under the same ids. */
declare const DATE_TIME_TASKS: IRawRecord[];
/** The task columns with a time of day on the start and due dates. */
declare const DATE_TIME_TASK_COLUMNS: IColumn[];
/** Every date-time task column, with the ones not named hidden. */
declare const getDateTimeTaskColumns: (...visibleColumnNames: string[]) => IColumn[];

/** A feature of the Gantt, loaded on every mount before the chart is drawn. */
/** One mount of a TaskGantt: what its modules load on and what its parts read. */
interface IGantt extends IRuntime {
    /** onChartReady(chart), onTasksParsed(isFirstLoad) and onDestroyed. */
    readonly events: { addEventListener(event: 'onChartReady' | 'onTasksParsed' | 'onDestroyed', listener: (...args: any[]) => void): () => void };
    /** chart from just before it is drawn, grid once both are drawn, and what modules provide. */
    readonly services: { get(key: string): any; find(key: string): any; observe(key: string, effect: (service: any) => void | (() => void)): () => void };
    /** The loaded modules, by name. */
    readonly modules: { get(name: string): any; find(name: string): any; observe(name: string, effect: (module: any) => void | (() => void)): () => void };
    /** The styles the chart is drawn with, nested under the chart. */
    readonly theme: { readonly hooks: { readonly styles: IHookPoint<(result: { styles: any[] }, theme: ITheme) => void> } };
    /** How a task's record maps to the span its bar runs over. */
    readonly schedule: {
        getSpan(record: IRecord): IGanttSpan | undefined;
        getDuration(record: IRecord): number | undefined;
        readonly hooks: { readonly duration: IHookPoint<(result: { duration: number }, parameters: { span: IGanttSpan; record?: IRecord }) => void>; readonly snap: IHookPoint<(...args: any[]) => void> };
    };
    /** What covers the chart while its tasks load. */
    readonly overlay: { isVisible(): boolean; show(key: string): void; hide(key: string): void };
    /** The chart's tasks; empty until the chart is drawn. */
    readonly tasks: {
        getRecord(taskId: string): IRecord | undefined;
        getTaskIds(): string[];
        isLocked(taskId: string): boolean;
        isSaving(taskId: string): boolean;
        readonly hooks: {
            readonly task: IHookPoint<(task: any, parameters: { record: IRecord }) => void>;
            readonly taskClass: IHookPoint<(classNames: string[], parameters: { record: IRecord; task: any }) => void>;
            readonly rowClass: IHookPoint<(classNames: string[], parameters: { record: IRecord; task: any }) => void>;
        };
    };
    readonly timeline: {
        jumpToToday(): void;
        fitRangeTo(span: IGanttSpan): void;
        readonly hooks: {
            readonly cellClass: IHookPoint<(classNames: string[], parameters: { date: Date }) => void>;
            readonly scaleCellClass: IHookPoint<(classNames: string[], parameters: { date: Date }) => void>;
        };
    };
    readonly zooming: {
        readonly events: IEventSubscriber<{ onZoomChanged: () => void }>;
        zoomToFit(): void;
        zoomToRange(span: IGanttSpan): void;
        showTask(record: IRecord): void;
        isDayScaleVisible(): boolean;
        getPixelsPerDay(): number;
        readonly hooks: { readonly scaleLabel: IHookPoint<(result: { label: string }, parameters: { date: Date; unit: string; step: number; row: number }) => void> };
    };
    readonly dragging: { disableDragging(): () => void; isDraggingDisabled(): boolean };
    /** What the Gantt keeps per view. */
    readonly state: IStateStore;
    readonly hooks: {
        /** Sets DHTMLX's config, templates and plugins before the chart is drawn. */
        readonly chartConfig: IHookPoint<(chart: any) => void>;
        /** What the modules draw over the chart. */
        readonly surfaces: IHookPoint<(surfaces: { key: string; onRender: () => JSX.Element | null }[]) => void>;
    };
    /** Whether the chart is drawn. */
    isChartReady(): boolean;
    /** Everything the modules draw over the chart, in order. */
    getSurfaces(): { key: string; onRender: () => JSX.Element | null }[];
    getProps(): any;
    getTaskRuntime(): ITaskRuntime;
    getLabels(set: ILabelSet): ILabels;
    /** The DHTMLX build the chart is drawn with. */
    getLibrary(): { Gantt: any; isPro: boolean };
    /** Redraws the chart, such as after a hook's answer changed. */
    render(): void;
}

interface IGanttModule<TName extends string = string> {
    name: string;
    /** Lower loads first; modules of the same priority load at the same time. Defaults to 0. */
    priority?: number;
    onLoad(gantt: IGantt, context: IModuleLoadParameters): any;
    onDestroy?(instance: any): void;
}

/** A date marked on the timeline with a line and a chip on the scale. */
interface IMarker {
    id: string;
    text: string;
    date: import('dayjs').Dayjs;
    /** The line's and the chip's colour; the theme's primary colour by default. */
    color?: string;
    /** How the line is drawn; dotted by default. */
    lineStyle?: 'solid' | 'dotted';
}

type MarkerSlot = (props: any) => JSX.Element | null;

interface IMarkersOptions {
    /** Today: enableMarker defaults to \`true\`, color to the theme's primary colour. */
    today?: { enableMarker?: boolean; color?: string; lineStyle?: 'solid' | 'dotted' };
    /** The project module's start and end: enableMarkers defaults to \`true\`, color to the theme's primary colour. */
    project?: { enableMarkers?: boolean; color?: string; lineStyle?: 'solid' | 'dotted' };
    /** The replaceable pieces of the markers: layer, column, track, scale, line and chip each have onRender. */
    components?: {
        layer?: Partial<{ onRender: MarkerSlot }>;
        column?: Partial<{ onRender: MarkerSlot }>;
        track?: Partial<{ onRender: MarkerSlot }>;
        scale?: Partial<{ onRender: MarkerSlot }>;
        line?: Partial<IMarkersUiLineComponents>;
        chip?: Partial<IMarkersUiChipComponents>;
    };
}

/** The marker a slot is drawn for, inside a Gantt marker. */
declare const useMarker: () => { marker: IMarker; left: number };
/** Where the markers of your own come from: loadMarkers runs on every mount and on reload. */
interface IMarkersStore {
    loadMarkers(): Promise<IMarker[]>;
}
/** The Gantt of the enclosing TaskGantt, inside anything it draws. */
declare const useGantt: () => IGantt;
/** chart or grid, or a module's service; undefined until it arrives. */
declare const useGanttService: (key: string) => any;
/** The module the Gantt loaded under name; throws when there is none. */
declare const useGanttModule: (name: string) => any;
/** Where a bar runs, its end exclusive. */
interface IGanttSpan {
    start: Date;
    end: Date;
}
/** The task a tooltip part is drawn for. */
declare const useTaskTooltip: () => {
    gantt: IGantt;
    record: IRecord;
    /** The chart's task, whose dates run ahead of the record's while its bar is dragged. */
    task: any;
    target: { x: number; y: number };
    /** Where the bar runs, ahead of the record while dragged; absent for a milestone. */
    span?: IGanttSpan;
    /** Where a milestone sits, and the columns its date came from. */
    milestone?: { date: Date; edges: ('start' | 'end')[] };
    /** In minutes; absent for a milestone. */
    duration?: number;
    /** The colour the bar is drawn in. */
    color?: string;
};
/** The dependency a link tooltip part is drawn for. */
declare const useLinkTooltip: () => { gantt: IGantt; dependency: ITaskDependency; predecessor?: IRecord; successor?: IRecord; target: { x: number; y: number } };
interface IDatasetControlControlMap {
    /** The TaskGantt in the body, while one is drawn. */
    gantt: IGantt;
}


/** The free MIT build of DHTMLX Gantt; every TaskGantt needs a library module. */
declare const createLibraryModule: () => IGanttModule;
/** A PRO build of DHTMLX Gantt, passed as its Gantt export. */
declare const createProLibraryModule: (parameters: { Gantt: unknown }) => IGanttModule;
/** Today, the project's start and end, and the store's own markers. */
declare const createMarkersModule: (parameters?: IMarkersOptions & { createStore?: (taskRuntime: ITaskRuntime) => { loadMarkers(): Promise<IMarker[]> } }) => IGanttModule;
/** A marker as a row of the \`markers\` table, its date as an ISO string. */
interface IMemoryMarker extends Omit<IMarker, 'date'> {
    date: string;
}
/** Markers kept in the \`markers\` table you pass. */
declare const createMemoryMarkersModule: (parameters: IMarkersOptions & { markers: MemoryTable<IMemoryMarker> }) => IGanttModule;
/** A day, or a run of days, on which tasks are not worked on. */
interface INonWorkingDay {
    id: string;
    /** The first day, of the first occurrence when it recurs. */
    date: import('dayjs').Dayjs;
    /** The last day, inclusive; leave it out for a single day. */
    endDate?: import('dayjs').Dayjs;
    /** What the scale says when its day is pointed at. */
    description?: string;
    /** An RRULE, such as FREQ=YEARLY, whose start is date. */
    recurrence?: string;
    /** What else the day carries, such as its own columns. */
    data?: { [key: string]: unknown };
}

interface INonWorkingDaysOptions {
    /** Whether Saturdays and Sundays are non-working days. Defaults to true. */
    enableWeekends?: boolean;
    isVisibleByDefault?: boolean;
    /** Whether a dragged or drawn task may start or end on a non-working day. Defaults to false. */
    enableDropOnNonWorkingDays?: boolean;
    /** The tooltip's replaceable pieces: onRender, onRenderContainer, and onRenderDescription, which gets the day's id and description. */
    components?: {
        tooltip?: Partial<{
            onRender: (props: any) => JSX.Element | null;
            onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
            onRenderDescription: (props: React.HTMLAttributes<HTMLSpanElement> & { day: { id: string; description: string } }) => JSX.Element | null;
        }>;
    };
}

/** Common holidays, plus a few company days, for the sample Gantt. */
declare const NON_WORKING_DAYS: IMemoryNonWorkingDay[];

/** Weekends and the store's days, shaded on the timeline and hidden from TaskDatasetControl.Settings. */
declare const createNonWorkingDaysModule: (parameters?: INonWorkingDaysOptions & { createStore?: (taskRuntime: ITaskRuntime) => { loadNonWorkingDays(): Promise<INonWorkingDay[]> } }) => IGanttModule;
/** A non-working day as a row of the \`nonWorkingDays\` table, its dates as ISO strings. */
interface IMemoryNonWorkingDay extends Omit<INonWorkingDay, 'date' | 'endDate'> {
    date: string;
    endDate?: string;
}
/** Non-working days kept in the \`nonWorkingDays\` table you pass. */
declare const createMemoryNonWorkingDaysModule: (parameters: INonWorkingDaysOptions & { nonWorkingDays: MemoryTable<IMemoryNonWorkingDay> }) => IGanttModule;
/** Where the non-working days of your own come from: loadNonWorkingDays runs on every mount and on reload. */
interface INonWorkingDaysStore {
    loadNonWorkingDays(): Promise<INonWorkingDay[]>;
}
/** Moves and resizes bars, writing the dates once the bar is dropped. */
declare const createBarDraggingModule: (parameters?: { enableMove?: boolean; enableResize?: boolean }) => IGanttModule;
/** Ctrl+drag draws a new task; a drag along a dateless row draws its dates. */
declare const createTaskDrawingModule: (parameters?: { components?: { preview?: { [slot: string]: unknown } } }) => IGanttModule;
/** Selects tasks from the chart; Shift+drag selects the bars under a band. */
declare const createTaskSelectionModule: (parameters?: { enableSelectionBox?: boolean }) => IGanttModule;


/** What a bar says when the pointer is on it, composed from TaskTooltip's parts. */
declare const createTaskTooltipModule: (parameters?: { components?: { onRender?: () => JSX.Element | null; [part: string]: unknown }; statusColumnName?: string }) => IGanttModule;
/** Draws the dependencies module's dependencies between the bars. */
declare const createLinksModule: (parameters?: { components?: { tooltip?: { onRender?: () => JSX.Element | null; [part: string]: unknown } } }) => IGanttModule;

declare namespace ComponentFramework {
    /** The lifecycle the host calls on a PCF control. */
    interface StandardControl<TInputs, TOutputs> {
        init(context: Context<TInputs, TOutputs>, notifyOutputChanged: () => void, state: Dictionary, container: HTMLDivElement): void;
        updateView(context: Context<TInputs, TOutputs>): void;
        getOutputs?(): TOutputs;
        destroy(): void;
    }
    type Dictionary = { [key: string]: any };
    namespace PropertyTypes {
        /** A text input parameter of the control's manifest. */
        interface StringProperty {
            raw: string | null;
        }
    }
}
declare module 'react-dom';
declare module 'dhtmlx-gantt-pro';
declare module '@talxis/base-controls/gantt' { export { TaskGantt, useMarker, createLibraryModule, createProLibraryModule, createMarkersModule, createMemoryMarkersModule, createNonWorkingDaysModule, createMemoryNonWorkingDaysModule, createBarDraggingModule, createTaskDrawingModule, createTaskSelectionModule, createTaskTooltipModule, createLinksModule, IGanttModule, IMarker, INonWorkingDay, IMemoryMarker, IMemoryNonWorkingDay, IGantt, IGanttSpan, IMarkersStore, INonWorkingDaysStore, useGantt, useGanttService, useGanttModule, useTaskTooltip, useLinkTooltip } from '@talxis/base-controls'; export interface IGanttModuleMap {} }

/** The instances DatasetControl modules provide, by name; extend it for a module of your own. */
interface IDatasetControlModuleMap {}

/** The record a Dataverse task grid sits on, such as the one the form shows. */
interface IDataverseHostRecord {
    entityName: string;
    id?: string;
    data?: IRawRecord;
}
/** Tasks in a Dataverse table, read through FetchXML and opened in their forms. */
declare class DataverseTaskStore implements ITaskStore {
    constructor(parameters: {
        taskRuntime: ITaskRuntime;
        /** Liquid over project and hostRecord. */
        fetchXml: string;
        hostRecord?: IDataverseHostRecord;
        form?: { editId?: string; bulkEditId?: string; getParameters?: (operation: 'edit' | 'bulkEdit' | 'open', defaults: any) => any };
    });
}
interface DataverseTaskStore extends ITaskStore { }
/** The user's own task columns as TALXIS attribute definitions and values. */
declare const createTalxisCustomColumnsModule: (parameters: { entityName: string; recordId?: string; navigationPropertyName?: string; enableCreation?: boolean; enableEditing?: boolean; enableDeletion?: boolean }) => IDatasetControlModule;
/** The project module for a project record in Dataverse. */
declare const createDataverseProjectModule: (parameters: { entityName: string; id: string; startDateColumn?: string; endDateColumn?: string; columns?: string[] }) => IProjectModule;

declare const ThemeContext: typeof import('@talxis/base-controls').ThemeContext;
declare const Dialog: typeof import('@talxis/base-controls').Dialog;
declare module '@fluentui/react';
declare const Dataset: typeof import('@talxis/client-libraries').Dataset;
type IMapViewRequest = import('@talxis/base-controls').IMapViewRequest;
type IViewportEvents = import('@talxis/base-controls').IViewportEvents;
declare const useMap: typeof import('@talxis/base-controls').useMap;
declare const useMapModule: typeof import('@talxis/base-controls').useMapModule;
declare const useMapRecords: typeof import('@talxis/base-controls').useMapRecords;
declare const useMapRecord: typeof import('@talxis/base-controls').useMapRecord;
type IGoogleMapsProps = import('@talxis/base-controls').IGoogleMapsProps;
type ILeafletProps = import('@talxis/base-controls').ILeafletProps;
type IMapModule<TName extends keyof import('@talxis/base-controls').IMapModuleMap = keyof import('@talxis/base-controls').IMapModuleMap> = import('@talxis/base-controls').IMapModule<TName>;
type IMapProps = import('@talxis/base-controls').IMapProps;
type IMapLibrary = import('@talxis/base-controls').IMapLibrary;
type IMap = import('@talxis/base-controls').IMap;
type IMapPoint = import('@talxis/base-controls').IMapPoint;
type IMapBounds = import('@talxis/base-controls').IMapBounds;
type IMapFieldMapping = import('@talxis/base-controls').IMapFieldMapping;
type IMapComponents = import('@talxis/base-controls').IMapComponents;
type ILeafletComponents = import('@talxis/base-controls').ILeafletComponents;
type IGoogleMapsComponents = import('@talxis/base-controls').IGoogleMapsComponents;
type ILeaflet = import('@talxis/base-controls').ILeaflet;
type IGoogleMaps = import('@talxis/base-controls').IGoogleMaps;
type ICardHeaderPartsComponents = import('@talxis/base-controls').ICardHeaderPartsComponents;
type IFieldValueComponents = import('@talxis/base-controls').IFieldValueComponents;
declare module 'react-leaflet';
declare module 'dayjs';
type IXrmFormContext = import('@talxis/base-controls').IXrmFormContext;
declare const useForm: typeof import('@talxis/base-controls').useForm;
declare const useValidationSummary: typeof import('@talxis/base-controls').useValidationSummary;
type IFormApi = import('@talxis/base-controls').IFormApi;
type IControlRenderProps = import('@talxis/base-controls').IControlRenderProps;
/** A column in the list, with what it offers to do. */
interface IEditColumnsListColumn {
    /** The column itself. */
    column: IColumn;
    /** What the list shows for it. */
    text: string;
    /** Remove, by default; an override adds its own next to it. */
    commands: IUiCommand[];
}
/** A button that opens a menu of commands. */
interface IUiMenuButtonRenderProps {
    className: string;
    text: string;
    /** The tooltip, when it says more than the text. */
    title?: string;
    iconName?: string;
    groups: IUiCommandGroup[];
    /** The command drawn as the current one. */
    selectedKey?: string;
    disabled?: boolean;
    /** Whether only the icon is drawn. */
    isCompact?: boolean;
    /** Put on the menu, which is drawn outside the button. */
    menuClassName?: string;
    onMenuOpen?: () => void;
}
/** The replaceable pieces of the ribbon's command bar. */
interface IRibbonUiCommandBarComponents {
    onRender: (props: IRibbonUiCommandBarRenderProps) => JSX.Element | null;
}
/** What the ribbon's command bar is handed. */
interface IRibbonUiCommandBarRenderProps {
    className: string;
    commands: IUiCommand[];
    /** Which side the commands are drawn against. */
    align: 'start' | 'end';
    /** Put on the icon of a command drawn from an \`iconUrl\`. */
    imageIconClassName: string;
}
/** The replaceable pieces of the ribbon's shimmer. */
interface IRibbonUiShimmerComponents {
    /** The placeholder drawn in place of the commands. */
    onRender: (props: IRibbonUiShimmerRenderProps) => JSX.Element | null;
}
/** What the ribbon's shimmer is handed. */
interface IRibbonUiShimmerRenderProps extends IUiShimmerRenderProps {
    /** In pixels. */
    width: number;
}
/** The replaceable pieces of a marker's chip on the scale. */
interface IMarkersUiChipComponents {
    onRender: (props: IMarkerUiChipRenderProps) => JSX.Element | null;
}
/** What a marker's chip is handed. */
interface IMarkerUiChipRenderProps {
    className: string;
    text: string;
    /** What the chip says when pointed at, such as the date. */
    title: string;
    color: string;
    /** Cuts the text off with an ellipsis past this width. */
    maxWidth?: number;
}
/** The replaceable pieces of a marker's line. */
interface IMarkersUiLineComponents {
    /** The line itself, down the whole timeline. */
    onRender: (props: IMarkerUiLineRenderProps) => JSX.Element | null;
}
/** What a marker's line is handed. */
interface IMarkerUiLineRenderProps {
    className: string;
    /** The colour its chip is filled with. */
    color: string;
    lineStyle: 'solid' | 'dotted';
}

/** A command bar button opening a menu of grouped commands. */
declare const MenuButton: (props: IUiMenuButtonRenderProps) => JSX.Element;

interface IGridCellRendererProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridCellRendererComponents;
}

interface IGridCellEmptyRendererProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: Pick<IGridCellRendererComponents, 'resizeGrip' | 'container' | 'loading' | 'commands'>;
}

interface IGridCellFieldRendererProps extends IGridCellRendererProps {}

/** The replaceable pieces of the element a cell is drawn in. */
interface IGridCellRootComponents {
    /** The element the cell's content is drawn in. */
    container?: Partial<IGridCellContainerComponents>;
    /** What a row is dragged taller by. */
    resizeGrip?: Partial<IGridCellResizeGripComponents>;
}

interface IGridCellRootProps extends ICellRendererParams {
    /** Whether the cell's control takes input instead of showing the value. */
    takesInput?: boolean;
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridCellRootComponents;
    children?: React.ReactNode;
}

/** The replaceable pieces of the element a cell's content is drawn in. */
interface IGridCellContainerComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}


/** What a waiting cell's placeholder is handed. */
type IGridCellLoadingRenderProps = IUiShimmerRenderProps;

/** The replaceable pieces of what a cell shows while it waits. */
interface IGridCellLoadingComponents {
    /** Defaults to \`Grid.Ui.Cell.Loading.Shimmer\`. */
    onRender: (props: IGridCellLoadingRenderProps) => JSX.Element | null;
}

interface IGridCellLoadingProps {
    children?: React.ReactNode;
    components?: Partial<IGridCellLoadingComponents>;
}

/** What the icon of an invalid cell is handed. */
interface IGridCellFieldErrorIconRenderProps {
    className: string;
    /** What is wrong with the value. */
    message: string;
}

/** The replaceable pieces of what a cell says about an invalid value. */
interface IGridCellFieldErrorComponents {
    /** What marks the cell's edges. */
    onRenderOutline: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The icon carrying the message; defaults to \`Grid.Ui.Cell.FieldError.Icon\`. */
    onRenderIcon: (props: IGridCellFieldErrorIconRenderProps) => JSX.Element | null;
}

interface IGridCellFieldErrorProps {
    components?: Partial<IGridCellFieldErrorComponents>;
}

/** What the lock is handed. */
interface IGridCellLockIconRenderProps {
    className: string;
    /** Why the value cannot be changed. */
    message?: string;
}

/** The replaceable pieces of what says a cell's value cannot be changed. */
interface IGridCellLockIconComponents {
    /** The icon carrying the message; defaults to \`Grid.Ui.Cell.LockIcon.Icon\`. */
    onRender: (props: IGridCellLockIconRenderProps) => JSX.Element | null;
}

interface IGridCellLockIconProps {
    components?: Partial<IGridCellLockIconComponents>;
}

/** The replaceable pieces of the room a cell's value is drawn in. */
interface IGridCellControlComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface IGridCellControlProps {
    components?: Partial<IGridCellControlComponents>;
    children?: React.ReactNode;
}

/** The replaceable piece of what a column draws for a cell's value. */
interface IGridCellColumnControlComponents2 {
    /** What draws the cell's value, the only slot handed a \`defaultRender\`. */
    onRender: (props: IGridValueRenderer, defaultRender: (props: IGridValueRenderer) => JSX.Element | null) => JSX.Element | null;
}

interface IGridCellColumnControlProps {
    components?: Partial<IGridCellColumnControlComponents2>;
}

/** What a cell's command bar is handed. */
interface IGridCellCommandsCommandBarRenderProps {
    className: string;
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands: IUiCommand[];
    /** Put on the icon of a command drawn from an \`iconUrl\`. */
    imageIconClassName: string;
}

/** The replaceable pieces of the commands a cell offers. */
interface IGridCellCommandsComponents {
    /** What the bar is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.Ui.Cell.Commands.CommandBar\`. */
    onRenderCommandBar: (props: IGridCellCommandsCommandBarRenderProps) => JSX.Element | null;
}

interface IGridCellCommandsProps {
    components?: Partial<IGridCellCommandsComponents>;
}

/** What the box a row is resized from is handed. */
interface IGridCellResizeGripRenderProps {
    className: string;
    /** Measured as the drag starts. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** What the grip is handed. */
interface IGridCellResizeGripHandleRenderProps {
    className: string;
    /** Listened on for the drag. */
    gripRef: React.RefObject<HTMLDivElement>;
}

/** The replaceable pieces of what a row is dragged taller by. */
interface IGridCellResizeGripComponents {
    /** The content and the grip's box; defaults to \`Grid.Ui.Cell.ResizeGrip.Box\`. */
    onRender: (props: IGridCellResizeGripRenderProps) => JSX.Element | null;
    /** What the drag is started from; defaults to \`Grid.Ui.Cell.ResizeGrip.Grip\`. */
    onRenderGrip: (props: IGridCellResizeGripHandleRenderProps) => JSX.Element | null;
}

interface IGridCellFieldProps {
    record: IRecord;
    /** The column to bind to, by name. */
    name: string;
    children?: React.ReactNode;
}

interface IGridCellNestedRootProps {
    children?: React.ReactNode;
}

interface IGridCellLegacyNestedControlProps {
    /** What the cell renderer would have been given. */
    controlProps: IGridValueRenderer;
    /** The cell this is drawing. */
    control: IGridControl;
}

/** What a column header's menu button is handed. */
interface IGridColumnHeaderRendererHeaderButtonRenderProps {
    className: string;
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
}

/** The replaceable pieces of the button a column header opens its menu with. */
interface IGridColumnHeaderRendererHeaderButtonComponents {
    /** Defaults to \`Grid.Ui.ColumnHeader.Button.CommandBarButton\`. */
    onRender: (props: IGridColumnHeaderRendererHeaderButtonRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the element a column header's content is drawn in. */
interface IGridColumnHeaderRendererHeaderContainerComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of what a column header draws before what names it. */
interface IGridColumnHeaderRendererHeaderPrefixComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of what a column header says it is, drawn in. */
interface IGridColumnHeaderRendererHeaderContentComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** What a column's name is handed. */
interface IGridColumnHeaderRendererHeaderLabelRenderProps {
    className: string;
    text?: string;
}

/** The replaceable pieces of what a column is called. */
interface IGridColumnHeaderRendererHeaderLabelComponents {
    /** Defaults to \`Grid.Ui.ColumnHeader.Label.Text\`. */
    onRender: (props: IGridColumnHeaderRendererHeaderLabelRenderProps) => JSX.Element | null;
}

/** What the required marker is handed. */
interface IGridColumnHeaderRendererRequiredMarkerRenderProps {
    className: string;
}

/** The replaceable pieces of what says a column asks for a value. */
interface IGridColumnHeaderRendererRequiredMarkerComponents {
    /** Defaults to \`Grid.Ui.ColumnHeader.RequiredMarker.Text\`. */
    onRender: (props: IGridColumnHeaderRendererRequiredMarkerRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of what a column header draws after the name. */
interface IGridColumnHeaderRendererHeaderSuffixComponents {
    /** What they are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** What the menu a column header opens is handed. */
interface IGridColumnHeaderRendererHeaderMenuRenderProps {
    /** Put on the menu, which is drawn outside the header. */
    className: string;
    /** One group a section, under the section's title. */
    groups: IUiCommandGroup[];
    /** The element the menu is drawn against. */
    anchor?: HTMLElement;
    onDismiss: () => void;
}

/** The replaceable pieces of the menu a column header opens. */
interface IGridColumnHeaderRendererHeaderMenuComponents {
    /** Defaults to \`Grid.Ui.ColumnHeader.Menu.Popup\`. */
    onRender: (props: IGridColumnHeaderRendererHeaderMenuRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of a column header, by the part they belong to. */
interface IGridColumnHeaderRendererComponents2 {
    /** The element the header's content is drawn in. */
    container?: Partial<IGridColumnHeaderRendererHeaderContainerComponents>;
    /** What the header opens its menu with. */
    button?: Partial<IGridColumnHeaderRendererHeaderButtonComponents>;
    /** What the modules draw before the name. */
    prefix?: Partial<IGridColumnHeaderRendererHeaderPrefixComponents>;
    /** What the header says the column is, drawn in. */
    content?: Partial<IGridColumnHeaderRendererHeaderContentComponents>;
    /** What the column is called. */
    label?: Partial<IGridColumnHeaderRendererHeaderLabelComponents>;
    /** What says the column asks for a value. */
    requiredMarker?: Partial<IGridColumnHeaderRendererRequiredMarkerComponents>;
    /** What is drawn after the name. */
    suffix?: Partial<IGridColumnHeaderRendererHeaderSuffixComponents>;
    /** The menu the header opens. */
    menu?: Partial<IGridColumnHeaderRendererHeaderMenuComponents>;
}

/** What a consumer sets through \`colDef.headerComponentParams\` to change a column's header. */
interface IHeaderRendererParameters {
    /** The seed the header's theme is generated from, in place of the grid's own. */
    theme?: ITheme;
    components?: IGridColumnHeaderRendererComponents2;
}

interface IGridColumnHeaderRendererProps extends IColumnHeaderParams, IHeaderRendererParameters {}

interface IGridColumnHeaderRootProps extends IColumnHeaderParams {
    /** The seed the header's theme is generated from, in place of the grid's own. */
    theme?: ITheme;
    components?: { container?: Partial<IGridColumnHeaderRendererHeaderContainerComponents> };
    children?: React.ReactNode;
}

interface IGridColumnHeaderButtonProps {
    children?: React.ReactNode;
    components?: Partial<IGridColumnHeaderRendererHeaderButtonComponents>;
}

interface IGridColumnHeaderPrefixProps {
    components?: Partial<IGridColumnHeaderRendererHeaderPrefixComponents>;
}

interface IGridColumnHeaderContentProps {
    children?: React.ReactNode;
    components?: Partial<IGridColumnHeaderRendererHeaderContentComponents>;
}

interface IGridColumnHeaderLabelProps {
    components?: Partial<IGridColumnHeaderRendererHeaderLabelComponents>;
}

interface IGridColumnHeaderRequiredMarkerProps {
    components?: Partial<IGridColumnHeaderRendererRequiredMarkerComponents>;
}

interface IGridColumnHeaderSuffixProps {
    components?: Partial<IGridColumnHeaderRendererHeaderSuffixComponents>;
}

interface IGridColumnHeaderMenuProps {
    components?: Partial<IGridColumnHeaderRendererHeaderMenuComponents>;
}

interface IGridRowLoadingProps extends ILoadingCellRendererParams<IRecord> {}

interface IGridRowErrorProps extends ICellRendererParams<IRecord> {
    /** What went wrong. */
    errorMessage: string;
}

/** The replaceable pieces of a column's cell in a group's row, by the part they belong to. */
interface IGridAggregationAggregateCellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'control' | 'columnControl' | 'commands'> {}

interface IGridAggregationAggregateCellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridAggregationAggregateCellComponents;
}

/** What a piece of a total is handed. */
interface IGridAggregationTotalCellTotalValueTextRenderProps {
    className: string;
    text?: string;
}

/** The replaceable pieces of what a total reads as. */
interface IGridAggregationTotalCellTotalValueComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Drawn only with a label; defaults to \`Grid.Aggregation.Ui.TotalValue.Label\`. */
    onRenderLabel: (props: IGridAggregationTotalCellTotalValueTextRenderProps) => JSX.Element | null;
    /** The total, formatted; defaults to \`Grid.Aggregation.Ui.TotalValue.Value\`. */
    onRenderValue: (props: IGridAggregationTotalCellTotalValueTextRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of a column's cell in the total row, by the part they belong to. */
interface IGridAggregationTotalCellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'commands'> {
    /** What the total reads as. */
    totalValue?: Partial<IGridAggregationTotalCellTotalValueComponents>;
}

interface IGridAggregationTotalCellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridAggregationTotalCellComponents;
}

interface IGridAggregationTotalValueProps {
    components?: Partial<IGridAggregationTotalCellTotalValueComponents>;
}

interface IGridAggregationUiTotalValueProps {
    /** What the total is of. */
    label?: string;
    /** The total, formatted. */
    value?: string;
    components?: Partial<IGridAggregationTotalCellTotalValueComponents>;
}

/** The pieces every cell is built from, drawn whether it is being edited or not. */
interface IGridCellComponents extends IGridCellRootComponents {
    /** What is drawn while the cell waits. */
    loading?: Partial<IGridCellLoadingComponents>;
    /** The room the cell's value is drawn in. */
    control?: Partial<IGridCellControlComponents>;
    /** What the column draws for the cell's value, or the input while it is being edited. */
    columnControl?: Partial<IGridCellColumnControlComponents2>;
}

/** The replaceable pieces of a cell being edited, by the part they belong to. */
interface IGridEditingCellEditorComponents extends IGridCellComponents {}

interface IGridEditingCellEditorProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridEditingCellEditorComponents;
}

interface IGridEditingCellFieldEditorProps extends IGridEditingCellEditorProps {}

interface IGridEditingRecordLockIconProps {
    components?: Partial<IGridCellLockIconComponents>;
}

/** The replaceable pieces of the lock cell, by the part they belong to. */
interface IGridEditingRecordLockIndicatorCellComponents {
    /** The element the lock is drawn in. */
    container?: Partial<IGridCellContainerComponents>;
    /** The lock itself. */
    lockIcon?: Partial<IGridCellLockIconComponents>;
}

interface IGridEditingRecordLockIndicatorCellProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridEditingRecordLockIndicatorCellComponents;
}

/** What the indicator's root slot is handed. */
interface IGridEditingRecordSaveIndicatorRenderProps {
    className: string;
    /** The element the error callout points at. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

type IGridEditingRecordSaveIndicatorState = 'saving' | 'succeeded' | 'failed';

/** What the status slot is handed. */
interface IGridEditingRecordSaveIndicatorStatusRenderProps {
    className: string;
    state: IGridEditingRecordSaveIndicatorState;
    /** Opens or closes the errors of a failed save. */
    onToggleErrors: () => void;
}

/** The replaceable pieces of what a row says about its last save. */
interface IGridEditingRecordSaveIndicatorComponents2 {
    /** Defaults to \`Grid.Editing.Ui.RecordSave.Indicator.Box\`. */
    onRender: (props: IGridEditingRecordSaveIndicatorRenderProps) => JSX.Element | null;
    /** The save's state; defaults to \`Grid.Editing.Ui.RecordSave.Indicator.Status\`. */
    onRenderStatus: (props: IGridEditingRecordSaveIndicatorStatusRenderProps) => JSX.Element | null;
}

/** What the header's icon is handed. */
interface IGridEditingRecordSaveIndicatorHeaderIconRenderProps {
    className: string;
}

/** What the header's title is handed. */
interface IGridEditingRecordSaveIndicatorHeaderTitleRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the error callout's header. */
interface IGridEditingRecordSaveIndicatorCalloutHeaderComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.Editing.Ui.RecordSave.ErrorCallout.Header.Icon\`. */
    onRenderIcon: (props: IGridEditingRecordSaveIndicatorHeaderIconRenderProps) => JSX.Element | null;
    /** Defaults to \`Grid.Editing.Ui.RecordSave.ErrorCallout.Header.Title\`. */
    onRenderTitle: (props: IGridEditingRecordSaveIndicatorHeaderTitleRenderProps) => JSX.Element | null;
}

/** What the field name or the message is handed. */
interface IGridEditingRecordSaveIndicatorCalloutErrorTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of one reason a record refused to save. */
interface IGridEditingRecordSaveIndicatorCalloutErrorComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.Editing.Ui.RecordSave.ErrorCallout.Error.FieldName\`. */
    onRenderFieldName: (props: IGridEditingRecordSaveIndicatorCalloutErrorTextRenderProps) => JSX.Element | null;
    /** Defaults to \`Grid.Editing.Ui.RecordSave.ErrorCallout.Error.Message\`. */
    onRenderMessage: (props: IGridEditingRecordSaveIndicatorCalloutErrorTextRenderProps) => JSX.Element | null;
}

/** What the dismiss button is handed. */
interface IGridEditingRecordSaveIndicatorDismissButtonRenderProps {
    text: string;
    /** Clears the failure. */
    onClear: () => void;
}

/** The replaceable pieces of the error callout's footer. */
interface IGridEditingRecordSaveIndicatorCalloutFooterComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.Editing.Ui.RecordSave.ErrorCallout.Footer.DismissButton\`. */
    onRenderDismissButton: (props: IGridEditingRecordSaveIndicatorDismissButtonRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of what a row says when its record refused to save. */
interface IGridEditingRecordSaveIndicatorErrorCalloutComponents {
    /** What it is drawn in; defaults to \`Grid.Editing.Ui.RecordSave.ErrorCallout.Popup\`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** What the list of errors is drawn in. */
    onRenderErrors: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    header?: Partial<IGridEditingRecordSaveIndicatorCalloutHeaderComponents>;
    /** Each reason the record refused to save. */
    error?: Partial<IGridEditingRecordSaveIndicatorCalloutErrorComponents>;
    footer?: Partial<IGridEditingRecordSaveIndicatorCalloutFooterComponents>;
}

/** The replaceable pieces a record's save status is drawn with, by the part they belong to. */
interface IGridEditingRecordSaveIndicatorComponents {
    /** The element the indicator is drawn in, where it is drawn in a cell of its own. */
    container?: Partial<IGridCellContainerComponents>;
    indicator?: Partial<IGridEditingRecordSaveIndicatorComponents2>;
    errorCallout?: Partial<IGridEditingRecordSaveIndicatorErrorCalloutComponents>;
}

interface IGridEditingRecordSaveIndicatorProps {
    /** What is drawn while there is no save to report. */
    children?: React.ReactNode;
    components?: IGridEditingRecordSaveIndicatorComponents;
}

interface IGridEditingRecordSaveIndicatorCellProps extends ICellRendererParams {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridEditingRecordSaveIndicatorComponents;
}

/** What the checkbox is handed. */
type IGridEditingRecordSaveSelectionCellCheckboxRenderProps = IUiCheckboxRenderProps;

/** The replaceable pieces of a row's checkbox. */
interface IGridEditingRecordSaveSelectionCellCheckboxComponents {
    /** What the checkbox is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.RowSelection.Ui.Checkbox.Checkbox\`. */
    onRenderCheckbox: (props: IGridEditingRecordSaveSelectionCellCheckboxRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of a row's checkbox cell that also reports its save. */
interface IGridEditingRecordSaveSelectionCellComponents extends IGridEditingRecordSaveIndicatorComponents {
    checkbox?: Partial<IGridEditingRecordSaveSelectionCellCheckboxComponents>;
}

interface IGridEditingRecordSaveSelectionCellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridEditingRecordSaveSelectionCellComponents;
}

/** One reason a record refused to save. */
interface IGridEditingUiRecordSaveIndicatorRecordSaveError {
    /** The display name of the field it is about, if it is about one. */
    fieldName?: string;
    message: string;
}

interface IGridEditingUiRecordSaveIndicatorErrorCalloutProps {
    /** What the callout points at. */
    anchor: React.RefObject<HTMLElement>;
    title: string;
    dismissText: string;
    errors: IGridEditingUiRecordSaveIndicatorRecordSaveError[];
    onDismiss: () => void;
    /** Called by the dismiss button, to clear the failure. */
    onClear: () => void;
    components?: Partial<IGridEditingRecordSaveIndicatorErrorCalloutComponents>;
}

interface IGridEditingUiRecordSaveIndicatorProps {
    state: IGridEditingRecordSaveIndicatorState;
    /** What the callout says when the save failed. */
    errorCallout?: Omit<IGridEditingUiRecordSaveIndicatorErrorCalloutProps, 'anchor' | 'onDismiss'>;
    components?: Partial<IGridEditingRecordSaveIndicatorComponents2>;
}

interface IGridEditingUiRecordSaveErrorCalloutHeaderProps {
    title: string;
    components?: Partial<IGridEditingRecordSaveIndicatorCalloutHeaderComponents>;
}

interface IGridEditingUiRecordSaveErrorCalloutErrorProps {
    /** The display name of the field it is about, if it is about one. */
    fieldName?: string;
    message: string;
    components?: Partial<IGridEditingRecordSaveIndicatorCalloutErrorComponents>;
}

interface IGridEditingUiRecordSaveErrorCalloutFooterProps {
    dismissText: string;
    /** Clears the failure. */
    onClear: () => void;
    components?: Partial<IGridEditingRecordSaveIndicatorCalloutFooterComponents>;
}

/** What the title is handed. */
interface IGridFilteringCalloutHeaderTitleRenderProps {
    className: string;
    text: string;
}

/** What the close button is handed. */
interface IGridFilteringCalloutCloseButtonRenderProps {
    className: string;
    onClose: () => void;
}

/** The replaceable pieces of the filter callout's header. */
interface IGridFilteringCalloutHeaderComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.Filtering.Ui.Callout.Header.Title\`. */
    onRenderTitle: (props: IGridFilteringCalloutHeaderTitleRenderProps) => JSX.Element | null;
    /** Defaults to \`Grid.Filtering.Ui.Callout.Header.CloseButton\`. */
    onRenderCloseButton: (props: IGridFilteringCalloutCloseButtonRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the callout a column's filter is set in. */
interface IGridFilteringCalloutComponents {
    /** What everything is drawn in; defaults to \`Grid.Filtering.Ui.Callout.Popup\`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** The title and the close button. */
    header?: Partial<IGridFilteringCalloutHeaderComponents>;
}

interface IGridFilteringCalloutProps {
    column: IColumn;
    /** What the callout points at. */
    target?: HTMLElement;
    onDismiss: () => void;
    components?: Partial<IGridFilteringCalloutComponents>;
}

interface IControl<TParameters extends IParameters, TOutputs, TComponentProps> {
    context: IPcfContext;
    parameters: TParameters;
    state?: any;
    /** Fires when the component changes the parameter value. It is usually fired directly after the change occurs in the value. */
    onNotifyOutputChanged?: (outputs: TOutputs) => void;
    /** Allows you to override the props of the internal component that the control uses for UI rendering. Might not work on every control. ONLY USE WHEN ABSOLUTELY NECESSARY AND CONSULT YOUR INTENTIONS WITH BRY! */
    onOverrideComponentProps?: (props: TComponentProps) => TComponentProps;
}

type IGridFilteringDatasetColumnFilteringExcludedProps = Pick<any, 'formatted'>;

interface IProperty extends Omit<Partial<any>, keyof IGridFilteringDatasetColumnFilteringExcludedProps | 'attributes'> {}

interface IStringProperty extends IProperty, Partial<any> {
    raw: string | null;
}

interface IDatasetColumnFilteringParameters extends IParameters {
    ColumnName: IStringProperty;
    Filtering: Filtering;
}

interface IInputParameters {
    value: IProperty;
    /** Tells the control to trigger \`notifyOutputChanged\` on it's unmount changes occured in bound parameter value. */
    NotifyOutputChangedOnUnmount?: Omit<any, 'attributes'>;
    EnableCopyButton?: Omit<any, 'attributes'>;
    EnableDeleteButton?: Omit<any, 'attributes'>;
    /** Shows the error message within the control. By default, the error is represented only by red outline. */
    ShowErrorMessage?: Omit<any, 'attributes'>;
}

interface IOptionSetProperty extends IProperty, Omit<Partial<any>, 'attributes'> {
    raw: number | null;
    attributes: Omit<Partial<any>, 'DefaultValue'> & {
        Options: any[];
    };
}

interface ITwoOptionsProperty extends IProperty, Omit<Partial<any>, 'attributes'> {
    raw: boolean;
    attributes: Omit<Partial<any>, 'DefaultValue'> & {
        Options: [
            any,
            any
        ];
    };
}

interface IOptionSetParameters extends IInputParameters {
    value: IOptionSetProperty;
    EnableOptionSetColors?: Omit<ITwoOptionsProperty, 'attributes'>;
}

interface IOutputs {
    [key: string]: any;
}

interface IOptionSetOutputs extends IOutputs {
    value?: number;
}

/** For components that have a read only variant. The read only mode should disable any attempts to change the component's value, but any action buttons present (apart for buttons that change the component's value) should be enabled. */
interface IGridFilteringDatasetColumnFilteringReadOnly {
    /** Will disable any inputs that are part of the component. */
    readOnly?: boolean;
}

/** For components that can show an error message. You can you the predefined \`\`<ErrorMessage>\`\` component to make this implementation easier. The component should also have a red border around it if possible (even in disabled state). */
interface IGridFilteringDatasetColumnFilteringErrorMessage {
    /** Will appear below the component if specified. */
    errorMessage?: string;
    /** Will hide the error message while keeping the error outline. */
    hideErrorMessage?: boolean;
}

/** For components that have a delete button. The delete button should not be visible when the component's value is empty (eg, if there is nothing to delete) or the component is in the read only mode. The button should also appear disabled while the component is in disabled state. If used along with the \`ISuffix\` interface, the delete button should be a part of the suffix items. It should also be the last item. Remember that all buttons (this includes \`IPrefix\`, \`ISuffix\`, \`ICopyButton\` and \`IDeleteButton\`) should have a fade in animation if the \`showOnlyOnHover\` prop is set to true! */
interface IGridFilteringDatasetColumnFilteringDeleteButton {
    /** Adds button to suffix that clears the component's value. If the component is controlled, you still need to clear the value manually by using the \`onClick\` function */
    deleteButtonProps?: any;
}

/** For components that can be disabled, meaning that they can't be interacted with. */
interface IGridFilteringDatasetColumnFilteringDisabled {
    /** Puts the component into disabled mode, meaning that the component will not be interactive. */
    disabled?: boolean;
}

/** For components, that can have an N number of action buttons before component's main content. These buttons should be active by default in read only mode and disabled while the component is in disabled state. Please refer to the TextField component for guidance on how to implement this interface. */
interface IGridFilteringDatasetColumnFilteringPrefix {
    /** Array of buttons displayed in component's prefix. */
    prefixItems?: any[];
}

/** For components, that can have an N number of action buttons after component's main content. These buttons should be active by default in read only mode and disabled while the component is in disabled state Please refer to the TextField component for guidance on how to implement this interface. */
interface IGridFilteringDatasetColumnFilteringSuffix {
    /** Array of buttons displayed in component's suffix. */
    suffixItems?: any[];
}

/** For components that have a copy button. The copy button should be active by default in read only mode and disabled while the component is in disabled state. Also, the copy button should only be visible when the component's value is not empty (eg, if there is something to copy). If used along with the \`ISuffix\` interface, the copy button should be a part of the suffix items. */
interface IGridFilteringDatasetColumnFilteringCopyButton {
    /** Adds button to suffix that copies the component's value to clipboard. */
    clickToCopyProps?: any & {
        successText?: string;
        getValueToCopy?: () => string | undefined;
    };
}

/** For components that can be drawn at whatever height their container gives them, rather than at the height they size themselves to. Everything between the component's root and the element carrying its border has to stretch for this to reach the input, which is what the class \`useClassNames\` adds does. */
interface IGridFilteringDatasetColumnFilteringFillAvailableSpace {
    /** Draws the component at the height of its container, filling what room there is and shrinking below its usual height where there is none. */
    fillAvailableSpace?: boolean;
}

interface IGridFilteringDatasetColumnFilteringComboBoxProps extends Omit<any, 'errorMessage' | 'caretDownButtonStyles'>, IGridFilteringDatasetColumnFilteringReadOnly, IGridFilteringDatasetColumnFilteringErrorMessage, IGridFilteringDatasetColumnFilteringDeleteButton, IGridFilteringDatasetColumnFilteringDisabled, IGridFilteringDatasetColumnFilteringPrefix, IGridFilteringDatasetColumnFilteringSuffix, IGridFilteringDatasetColumnFilteringDeleteButton, IGridFilteringDatasetColumnFilteringCopyButton, IGridFilteringDatasetColumnFilteringFillAvailableSpace {}

interface IOptionSet extends IControl<IOptionSetParameters, IOptionSetOutputs, IGridFilteringDatasetColumnFilteringComboBoxProps> {}

type IGridFilteringDatasetColumnFilteringNestedControlName = 'TextField' | 'OptionSet' | 'MultiSelectOptionSet' | 'Lookup' | 'Decimal' | 'Duration' | 'DateTime' | (string & {});

interface IBinding {
    /** The data type of the binding. */
    type: DataType;
    /** Indicates whether the binding is static or bound. */
    isStatic: boolean;
    /** The value of the binding. */
    value: any;
    /** Formatted value of the binding */
    formattedValue?: string | null;
    /** Indicates whether the binding has an error. */
    error?: boolean;
    /** The error message associated with the binding, if any. */
    errorMessage?: string;
    /** Optional metadata for the binding. */
    metadata?: {
        entityName?: string;
        attributeName?: string;
        onOverrideMetadata?: (metadata: any) => any;
    };
    /** Callback function to notify when the binding's output value changes. */
    onNotifyOutputChanged?: (newValue: any) => void;
}

interface IControlStates {
    /** Indicates whether the control is disabled. */
    isControlDisabled?: boolean;
}

interface INestedControlRendererParameters extends IParameters {
    /** Specifies the name of the control to be rendered. This can be either a custom PCF control or a base control. */
    ControlName: IGridFilteringDatasetColumnFilteringNestedControlName;
    /** Optional bindings that will be passed to the control. These bindings provide data and metadata to the control. */
    Bindings?: {
        [key: string]: IBinding;
    };
    /** Specifies the type of loading indicator to display before the control is fully loaded. */
    LoadingType?: 'spinner' | 'shimmer' | 'none';
    /** Optional configuration to set the control's state, such as enabling or disabling the control. */
    ControlStates?: IControlStates;
}

interface INestedControlRendererComponentProps {
    /** Props for the loading indicator that appears before the control is fully loaded. */
    loadingProps: {
        spinnerProps: ISpinnerProps;
        shimmerProps: IShimmerProps;
        containerProps: React.HTMLAttributes<HTMLDivElement>;
    };
    /** Props for the message bar that displays error messages. */
    messageBarProps: any & {
        buttonProps: IButtonProps;
    };
    /** Props for the top-level container that wraps the control and other elements like the loading indicator. */
    rootContainerProps: React.HTMLAttributes<HTMLDivElement>;
    /** Props for the container used to render the control. */
    controlContainerProps: React.HTMLAttributes<HTMLDivElement>;
    /** Callback function that allows you to override the generated control props. */
    onOverrideControlProps: (props: IControl<any, any, any>) => IControl<any, any, any>;
    /** Callback function that allows you to override the default control render. */
    onOverrideRender: (control: any, isCustomPcfComponent: boolean, defaultRender: () => void) => void;
    /** Callback function that allows you to override the default control unmount behavior. */
    onOverrideUnmount: (control: any, defaultUnmount: () => void) => void;
    /** Can be used to override the loading state of the control. */
    onOverrideIsLoading: () => boolean;
}

interface INestedControlRenderer extends IControl<INestedControlRendererParameters, IOutputs, INestedControlRendererComponentProps> {}

interface IGridFilteringDatasetColumnFilteringButtonsProps {
    container: React.HTMLAttributes<HTMLDivElement>;
    onRenderApplyButton: (props: IButtonProps, defaultRender: (props: IButtonProps) => React.ReactElement) => React.ReactElement;
    onRenderClearButton: (props: IButtonProps, defaultRender: (props: IButtonProps) => React.ReactElement) => React.ReactElement;
}

interface IGridFilteringDatasetColumnFilteringComponentProps2 {
    container: React.HTMLAttributes<HTMLDivElement>;
    valueControlsContainer: React.HTMLAttributes<HTMLDivElement>;
    onRenderConditionOperatorControl: (props: IOptionSet, defaultRender: (props: IOptionSet) => React.ReactElement) => React.ReactElement;
    onRenderConditionValueControl: (props: INestedControlRenderer, defaultRender: (props: INestedControlRenderer) => React.ReactElement) => React.ReactElement;
    onRenderButtons: (props: IGridFilteringDatasetColumnFilteringButtonsProps, defaultRender: (props: IGridFilteringDatasetColumnFilteringButtonsProps) => React.ReactElement) => React.ReactElement;
}

interface IGridFilteringDatasetColumnFilteringComponentProps {
    onRender: (props: IGridFilteringDatasetColumnFilteringComponentProps2, defaultRender: (props: IGridFilteringDatasetColumnFilteringComponentProps2) => React.ReactElement) => React.ReactElement;
}

interface IDatasetColumnFiltering extends IControl<IDatasetColumnFilteringParameters, ComponentFramework.PropertyHelper.DataSetApi.FilterExpression, IGridFilteringDatasetColumnFilteringComponentProps> {}

interface IGridFilteringUiCalloutProps {
    /** What the callout points at. */
    anchor?: HTMLElement;
    title: string;
    onDismiss: () => void;
    /** What the filter is set with, drawn under the header. */
    children?: React.ReactNode;
    components?: Partial<IGridFilteringCalloutComponents>;
}

interface IGridFilteringUiCalloutHeaderProps {
    title: string;
    onClose: () => void;
    components?: Partial<IGridFilteringCalloutHeaderComponents>;
}

/** What a group's chevron is handed. */
interface IGridGroupingCellToggleButtonRenderProps {
    className: string;
    isExpanded: boolean;
    /** The accessible name and tooltip. */
    text?: string;
    onToggle: () => void;
}

/** The replaceable pieces of what opens and closes one group. */
interface IGridGroupingCellToggleComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.Grouping.Ui.Toggle.Button\`. */
    onRenderButton: (props: IGridGroupingCellToggleButtonRenderProps) => JSX.Element | null;
}

/** What a group's count is handed. */
interface IGridGroupingCellCountRenderProps {
    className: string;
    count: number;
}

/** The replaceable pieces of how many records a group holds. */
interface IGridGroupingCellCountComponents {
    /** Defaults to \`Grid.Grouping.Ui.Count.Text\`. */
    onRender: (props: IGridGroupingCellCountRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of a group row's grouped cell, by the part they belong to. */
interface IGridGroupingCellComponents extends Pick<IGridCellRendererComponents, 'container' | 'loading' | 'control' | 'columnControl' | 'commands'> {
    /** The chevron that opens and closes the group. */
    toggle?: Partial<IGridGroupingCellToggleComponents>;
    /** How many records the group holds. */
    count?: Partial<IGridGroupingCellCountComponents>;
}

interface IGridGroupingCellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridGroupingCellComponents;
}

interface IGridGroupingCountProps {
    components?: Partial<IGridGroupingCellCountComponents>;
}

/** What an expand or collapse button is handed. */
interface IGridGroupingExpansionHeaderCollapseButtonRenderProps {
    className: string;
    /** Whether the button opens or closes a level of groups. */
    action: 'expand' | 'collapse';
    title: string;
    disabled: boolean;
    onClick: () => void;
}

/** The replaceable pieces of what opens and closes the groups a level at a time. */
interface IGridGroupingExpansionHeaderExpandCollapseComponents {
    /** What both buttons are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.Grouping.Ui.ExpandCollapse.Button\`. */
    onRenderButton: (props: IGridGroupingExpansionHeaderCollapseButtonRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the expansion column's header, by the part they belong to. */
interface IGridGroupingExpansionHeaderComponents {
    expandCollapse?: Partial<IGridGroupingExpansionHeaderExpandCollapseComponents>;
}

interface IGridGroupingExpansionHeaderProps extends IColumnHeaderParams {
    components?: IGridGroupingExpansionHeaderComponents;
}

interface IGridGroupingUiExpandCollapseProps {
    expandTitle: string;
    collapseTitle: string;
    canExpand: boolean;
    canCollapse: boolean;
    onExpand: () => void;
    onCollapse: () => void;
    components?: Partial<IGridGroupingExpansionHeaderExpandCollapseComponents>;
}

interface IGridGroupingUiToggleProps {
    isExpanded: boolean;
    /** Accessible name and tooltip while the row is closed. */
    expandText?: string;
    /** Accessible name and tooltip while the row is open. */
    collapseText?: string;
    onToggle: () => void;
    components?: Partial<IGridGroupingCellToggleComponents>;
}

interface IGridGroupingUiCountProps {
    count: number;
    /** Which edge the cell's value reads from. */
    alignment?: IAlignment;
    components?: Partial<IGridGroupingCellCountComponents>;
}

/** The replaceable pieces of a row's checkbox cell, by the part they belong to. */
interface IGridRowSelectionCellComponents {
    /** The element the checkbox is drawn in. */
    container?: Partial<IGridCellContainerComponents>;
    checkbox?: Partial<IGridEditingRecordSaveSelectionCellCheckboxComponents>;
}

interface IGridRowSelectionCellProps extends ICellRendererParams<IRecord> {
    /** The seed the cell's theme is generated from, in place of the grid's own striped by row. */
    theme?: ITheme;
    components?: IGridRowSelectionCellComponents;
}

interface IGridRowSelectionCheckboxProps {
    components?: Partial<IGridEditingRecordSaveSelectionCellCheckboxComponents>;
}

/** What the checkbox is handed. */
type IGridRowSelectionHeaderCheckboxRenderProps = IUiCheckboxRenderProps;

/** The replaceable pieces of the checkbox that selects every row. */
interface IGridRowSelectionHeaderCheckboxComponents {
    /** What the checkbox is drawn in, drawn even while the checkbox is not. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Grid.RowSelection.Ui.HeaderCheckbox.Checkbox\`. */
    onRenderCheckbox: (props: IGridRowSelectionHeaderCheckboxRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the checkbox column's header, by the part they belong to. */
interface IGridRowSelectionHeaderComponents {
    headerCheckbox?: Partial<IGridRowSelectionHeaderCheckboxComponents>;
}

interface IGridRowSelectionHeaderProps extends IColumnHeaderParams {
    components?: IGridRowSelectionHeaderComponents;
}

interface IGridRowSelectionUiCheckboxProps {
    state: IGridRowSelectionState;
    disabled?: boolean;
    onToggle: () => void;
    components?: Partial<IGridEditingRecordSaveSelectionCellCheckboxComponents>;
}

interface IGridRowSelectionUiHeaderCheckboxProps {
    state: IGridRowSelectionState;
    isCheckboxVisible: boolean;
    onChange: (checked: boolean) => void;
    components?: Partial<IGridRowSelectionHeaderCheckboxComponents>;
}

interface IGridUiCellContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    components?: Partial<IGridCellContainerComponents>;
}

interface IGridUiCellControlProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Which edge the value reads from. */
    alignment?: IAlignment;
    components?: Partial<IGridCellControlComponents>;
}

interface IGridUiCellFieldErrorProps {
    /** What is wrong with the value, in the record's words. */
    message?: string;
    /** Which edge the cell's value reads from. */
    alignment?: IAlignment;
    components?: Partial<IGridCellFieldErrorComponents>;
}

interface IGridUiCellResizeGripProps {
    /** The row's height a drag starts from. */
    height?: number;
    /** The height the drag has reached, as it reaches it. */
    onResize: (height: number) => void;
    /** Put on the container, alongside its own class. */
    className?: string;
    children?: React.ReactNode;
    components?: Partial<IGridCellResizeGripComponents>;
}

interface IGridUiCellCommandsProps {
    commands: IUiCommand[];
    /** The ones that live in the overflow menu however much room the cell has. */
    overflowCommands?: IUiCommand[];
    /** Where the buttons sit in the width the bar takes. */
    alignment?: IAlignment;
    className?: string;
    components?: Partial<IGridCellCommandsComponents>;
}

interface IGridUiCellLoadingProps {
    /** Whether the cell is waiting on something. */
    isLoading?: boolean;
    /** Put on the shimmer's root, alongside its own class. */
    className?: string;
    children?: React.ReactNode;
    components?: Partial<IGridCellLoadingComponents>;
}

interface IGridUiCellLockIconProps {
    /** Why the value cannot be changed, shown in the tooltip. */
    message?: string;
    /** Which edge the cell's value reads from. */
    alignment?: IAlignment;
    /** Put on the icon's root, alongside its own class. */
    className?: string;
    components?: Partial<IGridCellLockIconComponents>;
}

interface IGridUiColumnHeaderContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    components?: Partial<IGridColumnHeaderRendererHeaderContainerComponents>;
}

interface IGridUiColumnHeaderButtonProps {
    title?: string;
    children?: React.ReactNode;
    onOpenMenu: () => void;
    components?: Partial<IGridColumnHeaderRendererHeaderButtonComponents>;
}

interface IGridUiColumnHeaderContentProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Which edge the column reads from. */
    alignment?: IAlignment;
    components?: Partial<IGridColumnHeaderRendererHeaderContentComponents>;
}

interface IGridUiColumnHeaderLabelProps {
    /** What the column is called. */
    name?: string;
    components?: Partial<IGridColumnHeaderRendererHeaderLabelComponents>;
}

interface IGridUiColumnHeaderRequiredMarkerProps {
    /** Whether the column asks for a value. Without one there is nothing to say. */
    isRequired?: boolean;
    className?: string;
    components?: Partial<IGridColumnHeaderRendererRequiredMarkerComponents>;
}

interface IGridUiColumnHeaderPrefixProps {
    /** Which edge the column reads from. */
    alignment?: IAlignment;
    /** Put on the container, alongside its own class. */
    className?: string;
    children?: React.ReactNode;
    components?: Partial<IGridColumnHeaderRendererHeaderPrefixComponents>;
}

interface IGridUiColumnHeaderSuffixProps {
    children?: React.ReactNode;
    components?: Partial<IGridColumnHeaderRendererHeaderSuffixComponents>;
}

interface IGridUiColumnHeaderMenuProps {
    /** What the menu offers. Nothing to offer is nothing to draw. */
    groups?: IUiCommandGroup[];
    /** The element the menu is drawn against. */
    anchor?: HTMLElement;
    onDismiss: () => void;
    components?: Partial<IGridColumnHeaderRendererHeaderMenuComponents>;
}

/** What a loading row's placeholder is handed. */
type IGridUiRowLoadingRenderProps = IUiShimmerRenderProps;

/** The replaceable pieces of a row that is loading. */
interface IGridUiRowLoadingComponents2 {
    /** The row's stand-in; defaults to \`Grid.Ui.Row.Loading.Shimmer\`. */
    onRender: (props: IGridUiRowLoadingRenderProps) => JSX.Element | null;
}

interface IGridUiRowLoadingProps {
    components?: Partial<IGridUiRowLoadingComponents2>;
}

/** What a failed row is handed. */
interface IGridUiRowErrorRenderProps {
    className: string;
    /** What went wrong. */
    message: string;
}

/** The replaceable pieces of a row that failed. */
interface IGridUiRowErrorComponents2 {
    /** What says what went wrong; defaults to \`Grid.Ui.Row.Error.MessageBar\`. */
    onRender: (props: IGridUiRowErrorRenderProps) => JSX.Element | null;
}

interface IGridUiRowErrorProps {
    /** What went wrong. */
    message: string;
    components?: Partial<IGridUiRowErrorComponents2>;
}

/** One link of a value: an address it navigates to, a click it runs, or neither. */
interface IGridUiValueRendererLink {
    text: string;
    href?: string;
    onClick?: () => void;
}

/** One option, as this component needs it. */
interface IGridUiValueRendererOptionSetOption2 {
    /** What it reads as. */
    label: string;
    /** What identifies it, and what tells it apart from the others across renders. */
    value?: string | number;
    /** The colour it is drawn in. Without one it is drawn in the colour of whatever holds it. */
    color?: string;
}

/** What a value is drawn as. */
type IGridUiValueRendererValue = {
    type: 'placeholder';
    text: string;
} | {
    type: 'text';
    text: string;
} | {
    type: 'link';
    link: IGridUiValueRendererLink;
} | {
    type: 'lookup';
    links: (IGridUiValueRendererLink & {
        key: string;
    })[];
} | {
    type: 'file';
    file: IFileValue;
    isImage: boolean;
} | {
    type: 'options';
    options: IGridUiValueRendererOptionSetOption2[];
};

/** An icon drawn before or after a value. */
interface IGridUiValueRendererAffixIcon {
    iconName?: string;
    /** An image drawn in place of a named icon. */
    iconUrl?: string;
    title?: string;
}

interface IGridUiValueRendererTextProps2 {
    text: string | null;
    isMultiline?: boolean;
    /** Whether this is a placeholder for an empty value. */
    isPlaceholder?: boolean;
}

interface IGridUiValueRendererLinkProps2 {
    text: string | null;
    /** Where it navigates to. Without one it is a link that only calls back. */
    href?: string;
    onClick?: () => void;
    isMultiline?: boolean;
}

interface IGridUiValueRendererLookupProps2 {
    children: JSX.Element[];
}

interface IGridUiValueRendererFileProps2 {
    file: IFileValue;
    /** Whether it is drawn as a picture of itself. */
    isImage: boolean;
}

/** What an option renderer is handed. */
interface IGridUiValueRendererOptionSetOptionRenderProps {
    option: IGridUiValueRendererOptionSetOption2;
}

/** The replaceable pieces of an option set. */
interface IGridUiValueRendererOptionSetComponents2 {
    /** What the options are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** One option; defaults to \`Grid.Ui.ValueRenderer.OptionSet.Option\`. */
    onRenderOption: (props: IGridUiValueRendererOptionSetOptionRenderProps) => JSX.Element;
}

/** What the affix icon slot is handed. */
interface IGridUiValueRendererAffixIconRenderProps {
    className: string;
    /** Which side of the value it sits on. */
    position: 'prefix' | 'suffix';
    iconName?: string;
    /** An image drawn in place of a named icon. */
    iconUrl?: string;
    title?: string;
}

/** The replaceable pieces of an icon beside a value. */
interface IGridUiValueRendererAffixIconComponents {
    /** Defaults to \`Grid.Ui.ValueRenderer.AffixIcon.Icon\`. */
    onRender: (props: IGridUiValueRendererAffixIconRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of a value. */
interface IGridUiValueRendererComponents2 {
    /** The box the value sits in; its \`children\` are the icons and the value. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** A text value, or an empty value's stand-in; defaults to \`Grid.Ui.ValueRenderer.Text\`. */
    onRenderText: (props: IGridUiValueRendererTextProps2) => JSX.Element;
    /** One link to an address, a record or nothing; defaults to \`Grid.Ui.ValueRenderer.Link\`. */
    onRenderLink: (props: IGridUiValueRendererLinkProps2) => JSX.Element;
    /** What holds a lookup's links; defaults to \`Grid.Ui.ValueRenderer.Lookup\`. */
    onRenderLookup: (props: IGridUiValueRendererLookupProps2) => JSX.Element;
    /** Defaults to \`Grid.Ui.ValueRenderer.File\`. */
    onRenderFile: (props: IGridUiValueRendererFileProps2) => JSX.Element;
    /** The options of an option set value drawn as tags. */
    options?: Partial<IGridUiValueRendererOptionSetComponents2>;
    /** The icons before and after the value. */
    affixIcon?: Partial<IGridUiValueRendererAffixIconComponents>;
}

interface IGridUiValueRendererProps {
    value: IGridUiValueRendererValue;
    /** Which edge the value reads from; defaults to \`'left'\`. */
    alignment?: IAlignment;
    /** Whether the value wraps onto as many lines as it needs. */
    isMultiline?: boolean;
    prefixIcon?: IGridUiValueRendererAffixIcon;
    suffixIcon?: IGridUiValueRendererAffixIcon;
    className?: string;
    components?: Partial<IGridUiValueRendererComponents2>;
}

interface IGridUiValueRendererAffixIconProps extends IGridUiValueRendererAffixIcon {
    position: 'prefix' | 'suffix';
    components?: Partial<IGridUiValueRendererAffixIconComponents>;
}

interface IGridUiValueRendererOptionSetProps {
    /** The options to draw, in the order they should read. */
    options: IGridUiValueRendererOptionSetOption2[];
    /** How they sit in the space they are given. Left, unless told otherwise. */
    alignment?: IAlignment;
    components?: Partial<IGridUiValueRendererOptionSetComponents2>;
}

type IWrapCompactProviderProps = React.HTMLAttributes<HTMLDivElement>;

/** The replaceable pieces of the header. */
interface IDatasetControlHeaderComponents {
    /** The box of the header, which turns its parts compact once they no longer fit on one line. */
    onRender: (props: IWrapCompactProviderProps) => JSX.Element | null;
}

/** Props for \`DatasetControl.Header\`. */
interface IDatasetControlHeaderProps {
    /** \`Header.Start\` and \`Header.End\`. */
    children?: React.ReactNode;
    /** Added to the header's box. */
    className?: string;
    /** Replacements for the header's slots. */
    components?: Partial<IDatasetControlHeaderComponents>;
}

/** The replaceable pieces of the header's start region. */
interface IDatasetControlHeaderStartComponents {
    /** The box of the header's start region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for \`DatasetControl.Header.Start\`. */
interface IDatasetControlHeaderStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IDatasetControlHeaderStartComponents>;
}

/** The replaceable pieces of the header's end region. */
interface IDatasetControlHeaderEndComponents {
    /** The box of the header's end region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for \`DatasetControl.Header.End\`. */
interface IDatasetControlHeaderEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IDatasetControlHeaderEndComponents>;
}

/** The replaceable pieces of the body. */
interface IDatasetControlBodyComponents {
    /** The box of the body. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for \`DatasetControl.Body\`. */
interface IDatasetControlBodyProps {
    /** What shows the records, such as a grid. */
    children?: React.ReactNode;
    /** Added to the body's box. */
    className?: string;
    /** Replacements for the body's slots. */
    components?: Partial<IDatasetControlBodyComponents>;
}

/** The replaceable pieces of the footer. */
interface IDatasetControlFooterComponents {
    /** The box of the footer. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for \`DatasetControl.Footer\`. */
interface IDatasetControlFooterProps {
    /** \`Footer.Start\` and \`Footer.End\`. */
    children?: React.ReactNode;
    /** Added to the footer's box. */
    className?: string;
    /** Replacements for the footer's slots. */
    components?: Partial<IDatasetControlFooterComponents>;
}

/** The replaceable pieces of the footer's start region. */
interface IDatasetControlFooterStartComponents {
    /** The box of the footer's start region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for \`DatasetControl.Footer.Start\`. */
interface IDatasetControlFooterStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IDatasetControlFooterStartComponents>;
}

/** The replaceable pieces of the footer's end region. */
interface IDatasetControlFooterEndComponents {
    /** The box of the footer's end region. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for \`DatasetControl.Footer.End\`. */
interface IDatasetControlFooterEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to the region's box. */
    className?: string;
    /** Replacements for the region's slots. */
    components?: Partial<IDatasetControlFooterEndComponents>;
}

/** What the view switcher is handed. */
type IDatasetControlViewSwitcherRenderProps = IUiMenuButtonRenderProps;

/** The replaceable pieces of the view switcher. */
interface IDatasetControlViewSwitcherComponents2 {
    /** The menu button; its \`groups\` are the views, then the commands. */
    onRender: (props: IDatasetControlViewSwitcherRenderProps) => JSX.Element | null;
}

/** Replacements for the view switcher's slots, and for the pieces inside it by name. */
type IDatasetControlViewSwitcherComponents = Partial<IDatasetControlViewSwitcherComponents2>;

/** Props for \`DatasetControl.ViewSwitcher\`. */
interface IDatasetControlViewSwitcherAdapterProps {
    /** Replacements for the switcher's pieces. */
    components?: IDatasetControlViewSwitcherComponents;
    /** What adds to the switcher, such as \`DatasetControl.UserQueries\`. */
    children?: React.ReactNode;
    /** Offers Set as default for the views \`onLoad\`'s store listed. */
    enableSetDefault?: boolean;
}

/** Props for \`DatasetControl.Ribbon\`; reach the ribbon through \`control.ribbon\`. */
interface IDatasetControlRibbonProps extends Omit<IRibbonProps, 'onSetup' | 'align'> {
    /** Adds Refresh, which asks first when there are unsaved changes; defaults to \`true\`. */
    enableRefresh?: boolean;
    /** Adds Save while there are unsaved changes; defaults to \`true\`. */
    enableSave?: boolean;
    /** Adds Discard changes while there are unsaved changes; defaults to \`true\`. */
    enableDiscard?: boolean;
}

/** What the box around the quick find is handed. */
interface IDatasetControlQuickFindRenderProps {
    className: string;
    /** The box the callout points at. */
    rootRef?: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
    /** Set when focus leaving the box folds the field away. */
    onFocusLeave?: () => void;
}

/** What the search field is handed. */
interface IDatasetControlQuickFindTextFieldRenderProps {
    className: string;
    text: string;
    placeholder: string;
    disabled: boolean;
    autoFocus: boolean;
    onTextChange: (text: string) => void;
    onSearch: () => void;
    /** Set while there is a query to clear. */
    onClear?: () => void;
    onClick: () => void;
    onBlur: () => void;
}

/** What the quick find's compact button is handed. */
interface IDatasetControlQuickFindCompactButtonRenderProps {
    className: string;
    /** The tooltip and accessible name. */
    text: string;
    /** Whether the folded field holds a query. */
    hasValue: boolean;
    disabled?: boolean;
    onExpand: () => void;
}

/** The replaceable pieces of the quick find's compact button. */
interface IDatasetControlQuickFindCompactButtonComponents {
    /** The button; defaults to \`DatasetControl.Ui.QuickFind.CompactButton.IconButton\`. */
    onRender: (props: IDatasetControlQuickFindCompactButtonRenderProps) => JSX.Element | null;
}

/** What the warning's icon is handed. */
interface IDatasetControlQuickFindWarningIconRenderProps {
    className: string;
}

/** What the warning's text is handed. */
interface IDatasetControlQuickFindWarningTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the wildcard warning. */
interface IDatasetControlQuickFindLikeWarningComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`DatasetControl.Ui.QuickFind.Callout.LikeWarning.Icon\`. */
    onRenderIcon: (props: IDatasetControlQuickFindWarningIconRenderProps) => JSX.Element | null;
    /** Defaults to \`DatasetControl.Ui.QuickFind.Callout.LikeWarning.Text\`. */
    onRenderText: (props: IDatasetControlQuickFindWarningTextRenderProps) => JSX.Element | null;
}

/** What the sentence above the columns is handed. */
interface IDatasetControlQuickFindListDescriptionRenderProps {
    className: string;
    start: string;
    /** The operator between the columns, drawn bold. */
    operator: string;
    end: string;
}

/** What one column a search matches on is handed. */
interface IDatasetControlQuickFindListColumnRenderProps {
    className: string;
    /** The column's display name. */
    text: string;
    columnName: string;
}

/** The replaceable pieces of the columns the quick find searches. */
interface IDatasetControlQuickFindColumnListComponents {
    /** The box holding the sentence and the columns. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The sentence; defaults to \`DatasetControl.Ui.QuickFind.Callout.ColumnList.Description\`. */
    onRenderDescription: (props: IDatasetControlQuickFindListDescriptionRenderProps) => JSX.Element | null;
    /** One column; defaults to \`DatasetControl.Ui.QuickFind.Callout.ColumnList.Column\`. */
    onRenderColumn: (props: IDatasetControlQuickFindListColumnRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the quick find callout. */
interface IDatasetControlQuickFindCalloutComponents {
    /** The callout itself; defaults to \`DatasetControl.Ui.QuickFind.Callout.Popup\`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Shown instead of the columns while the query starts with a wildcard. */
    likeWarning?: Partial<IDatasetControlQuickFindLikeWarningComponents>;
    /** Replacements for the columns' slots. */
    columnList?: Partial<IDatasetControlQuickFindColumnListComponents>;
}

/** The replaceable pieces of the quick find. */
interface IDatasetControlQuickFindComponents {
    /** The box the callout points at; defaults to \`DatasetControl.Ui.QuickFind.Box\`. */
    onRender: (props: IDatasetControlQuickFindRenderProps) => JSX.Element | null;
    /** The search field; defaults to \`DatasetControl.Ui.QuickFind.TextField\`. */
    onRenderTextField: (props: IDatasetControlQuickFindTextFieldRenderProps) => JSX.Element | null;
    /** The search button drawn in place of the field while the quick find is compact. */
    compact?: Partial<IDatasetControlQuickFindCompactButtonComponents>;
    /** What explains how the search matches, under the field. */
    callout?: Partial<IDatasetControlQuickFindCalloutComponents>;
}

/** Props for \`DatasetControl.QuickFind\`. */
interface IDatasetControlQuickFindAdapterProps {
    /** Replacements for the quick find's slots. */
    components?: Partial<IDatasetControlQuickFindComponents>;
}

interface IDatasetControlNotificationsNotificationBarProps {
    components?: Partial<INotificationMessageBarComponents>;
}

/** The page a paging button moves to. */
type IDatasetControlPaginationTarget = 'first' | 'previous' | 'next' | 'last';

/** What a paging button is handed. */
interface IDatasetControlPaginationButtonRenderProps {
    className: string;
    target: IDatasetControlPaginationTarget;
    title: string;
    disabled: boolean;
    onMove: () => void;
}

/** Everything the page number field's \`onRender\` needs to draw it. */
interface IDatasetControlPaginationPageNumberFieldRenderProps {
    /** The field's look. */
    className: string;
    /** What the field shows: the current page, or what the user is typing. */
    text: string;
    /** The current page, counted from 1. */
    pageNumber: number;
    /** Names the field for screen readers. */
    ariaLabel: string;
    disabled?: boolean;
    /** Call with every edit of the text. */
    onTextChange: (text: string) => void;
    /** Call when the user confirms, such as on Enter or blur; goes to the typed page. */
    onCommit: () => void;
    /** Call when the user backs out, such as on Escape; restores the current page. */
    onCancel: () => void;
}

/** The replaceable pieces of the page number field. */
interface IDatasetControlPaginationPageNumberFieldComponents {
    /** The field; defaults to \`DatasetControl.Ui.Pagination.PageNumberField.TextField\`. */
    onRender: (props: IDatasetControlPaginationPageNumberFieldRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the pagination. */
interface IDatasetControlPaginationComponents {
    /** The box holding the buttons and the page number. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** First, previous, next or last; defaults to \`DatasetControl.Ui.Pagination.Button\`. */
    onRenderButton: (props: IDatasetControlPaginationButtonRenderProps) => JSX.Element | null;
    /** The box holding the page text, the page number field and the page count. */
    onRenderPageNumber: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text before the page number field. */
    onRenderPageText: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The text after the page number field; not drawn when the count is unknown. */
    onRenderPageCount: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** The slots of the page number field. */
    pageNumberField?: Partial<IDatasetControlPaginationPageNumberFieldComponents>;
}

/** Props for \`DatasetControl.Pagination\`. */
interface IDatasetControlPaginationAdapterProps {
    /** Replacements for the pagination's slots. */
    components?: Partial<IDatasetControlPaginationComponents>;
}

/** What the page size switcher is handed. */
type IDatasetControlPageSizeSwitcherRenderProps = IUiMenuButtonRenderProps;

/** The replaceable pieces of the page size switcher. */
interface IDatasetControlPageSizeSwitcherComponents {
    /** The menu button; its one group holds the page sizes. */
    onRender: (props: IDatasetControlPageSizeSwitcherRenderProps) => JSX.Element | null;
}

/** Props for \`DatasetControl.PageSizeSwitcher\`. */
interface IDatasetControlPageSizeSwitcherAdapterProps {
    /** The sizes the menu offers. */
    pageSizes?: number[];
    /** Replacements for the switcher's slots. */
    components?: Partial<IDatasetControlPageSizeSwitcherComponents>;
}

/** What the empty state's icon is handed. */
interface IDatasetControlEmptyStateIconRenderProps {
    className: string;
}

/** What the empty state's message is handed. */
interface IDatasetControlEmptyStateTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the empty state. */
interface IDatasetControlEmptyStateComponents {
    /** What the icon and the message are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** What is drawn above the message; defaults to \`DatasetControl.Ui.EmptyState.Icon\`. */
    onRenderIcon: (props: IDatasetControlEmptyStateIconRenderProps) => JSX.Element | null;
    /** What says there is nothing to show; defaults to \`DatasetControl.Ui.EmptyState.Text\`. */
    onRenderText: (props: IDatasetControlEmptyStateTextRenderProps) => JSX.Element | null;
}

/** Props for \`DatasetControl.EmptyState\`. */
interface IDatasetControlEmptyStateProps {
    /** What shows the records while there are some. */
    children?: React.ReactNode;
    /** Replacements for the empty state's slots. */
    components?: Partial<IDatasetControlEmptyStateComponents>;
}

/** What a header button is handed. */
interface IDatasetControlEditColumnsHeaderButtonRenderProps {
    className: string;
    text: string;
    iconName: string;
    /** Whether only the icon is drawn, with the text as a tooltip. */
    isCompact: boolean;
    disabled?: boolean;
    onClick: () => void;
}

/** The replaceable pieces of a header button. */
interface IDatasetControlEditColumnsHeaderButtonComponents {
    /** The button; defaults to \`DatasetControl.Ui.Header.Button.CommandButton\`. */
    onRender: (props: IDatasetControlEditColumnsHeaderButtonRenderProps) => JSX.Element | null;
}

/** What the column editor's panel is handed. */
interface IDatasetControlEditColumnsPanelRenderProps {
    title: string;
    /** What a click outside the panel is told apart from a layer opened over it by. */
    contentRef: React.RefObject<HTMLDivElement>;
    /** The content. */
    children?: React.ReactNode;
    /** The save and cancel buttons. */
    footer: React.ReactNode;
    /** Closes the panel without saving. */
    onDismiss: () => void;
}

/** What the panel's content is handed. */
interface IDatasetControlEditColumnsPanelContentRenderProps {
    className: string;
    contentRef: React.RefObject<HTMLDivElement>;
    /** The commands, the selectors and the column list. */
    children?: React.ReactNode;
}

/** What the commands above the selectors are handed. */
interface IDatasetControlEditColumnsPanelCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** What the save button is handed. */
interface IDatasetControlEditColumnsSaveButtonRenderProps {
    text: string;
    disabled?: boolean;
    onSave: () => void;
}

/** What the cancel button is handed. */
interface IDatasetControlEditColumnsCancelButtonRenderProps {
    text: string;
    onCancel: () => void;
}

/** The replaceable pieces of the panel's footer. */
interface IDatasetControlEditColumnsPanelFooterComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`DatasetControl.Ui.EditColumns.Panel.Footer.SaveButton\`. */
    onRenderSaveButton: (props: IDatasetControlEditColumnsSaveButtonRenderProps) => JSX.Element | null;
    /** Defaults to \`DatasetControl.Ui.EditColumns.Panel.Footer.CancelButton\`. */
    onRenderCancelButton: (props: IDatasetControlEditColumnsCancelButtonRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the column editor's panel. */
interface IDatasetControlEditColumnsPanelComponents {
    /** The panel; defaults to \`DatasetControl.Ui.EditColumns.Panel.Drawer\`. */
    onRender: (props: IDatasetControlEditColumnsPanelRenderProps) => JSX.Element | null;
    onRenderContent: (props: IDatasetControlEditColumnsPanelContentRenderProps) => JSX.Element | null;
    /** Above the selectors; defaults to \`DatasetControl.Ui.EditColumns.Panel.Commands\`. */
    onRenderCommands: (props: IDatasetControlEditColumnsPanelCommandsRenderProps) => JSX.Element | null;
    /** The save and cancel buttons. */
    footer?: Partial<IDatasetControlEditColumnsPanelFooterComponents>;
}

/** What the label above the selector is handed. */
interface IDatasetControlEditColumnsSelectorLabelRenderProps {
    className: string;
    text: string;
}

/** What one option of a picker is handed. */
interface IDatasetControlEditColumnsSelectorOptionRenderProps<TOption> {
    className: string;
    /** The option itself. */
    option: TOption;
    /** What the option shows. */
    text: string;
    /** What the option says when pointed at. */
    tooltip: string;
}

/** The replaceable pieces of a column editor's selector. */
interface IDatasetControlEditColumnsSelectorComponents<TOption> {
    /** What the label and the select are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`DatasetControl.Ui.EditColumns.Selector.Label\`. */
    onRenderLabel: (props: IDatasetControlEditColumnsSelectorLabelRenderProps) => JSX.Element | null;
    /** Wraps the select itself, e.g. to draw something next to it. */
    onRenderSelector: (props: {
        children: React.ReactNode;
    }) => JSX.Element | null;
    /** One option; defaults to \`DatasetControl.Ui.EditColumns.Selector.Option\`. */
    onRenderOption: (props: IDatasetControlEditColumnsSelectorOptionRenderProps<TOption>) => JSX.Element | null;
}

/** What the column list is handed. */
interface IDatasetControlEditColumnsColumnListRenderProps {
    className: string;
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
}

/** What a draggable column is handed. */
interface IDatasetControlEditColumnsListColumnRenderProps {
    className: string;
    columnName: string;
    /** The element dragged. */
    rootRef: (element: HTMLElement | null) => void;
    /** Where the drag has moved it. */
    style: React.CSSProperties;
    /** What makes the element draggable, spread onto it. */
    dragProps: React.HTMLAttributes<HTMLElement>;
    children: React.ReactNode;
}

/** What a column's name is handed. */
interface IDatasetControlEditColumnsColumnTextRenderProps {
    className: string;
    text: string;
}

/** What a column's commands are handed. */
interface IDatasetControlEditColumnsColumnCommandsRenderProps {
    className: string;
    commands: IUiCommand[];
}

/** The replaceable pieces of a column in the list. */
interface IDatasetControlEditColumnsListColumnComponents {
    /** Defaults to \`DatasetControl.Ui.EditColumns.ColumnList.Column.Box\`. */
    onRender: (props: IDatasetControlEditColumnsListColumnRenderProps) => JSX.Element | null;
    /** Defaults to \`DatasetControl.Ui.EditColumns.ColumnList.Column.Text\`. */
    onRenderText: (props: IDatasetControlEditColumnsColumnTextRenderProps) => JSX.Element | null;
    /** Defaults to \`DatasetControl.Ui.EditColumns.ColumnList.Column.Commands\`. */
    onRenderCommands: (props: IDatasetControlEditColumnsColumnCommandsRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the column list. */
interface IDatasetControlEditColumnsColumnListComponents {
    /** What the columns are drawn in, and what is scrolled to a column. */
    onRender: (props: IDatasetControlEditColumnsColumnListRenderProps) => JSX.Element | null;
    /** Each draggable column. */
    column?: Partial<IDatasetControlEditColumnsListColumnComponents>;
}

/** Replacements for the pieces of the column editor. */
interface IDatasetControlEditColumnsComponents {
    /** The button that opens the editor. */
    button?: Partial<IDatasetControlEditColumnsHeaderButtonComponents>;
    /** The panel the editor sits in. */
    panel?: Partial<IDatasetControlEditColumnsPanelComponents>;
    /** The picker of the entity columns are added from. */
    scopeSelector?: Partial<IDatasetControlEditColumnsSelectorComponents<IAvailableRelatedColumn>>;
    /** The picker of the column to add. */
    columnSelector?: Partial<IDatasetControlEditColumnsSelectorComponents<IColumn>>;
    /** The list of the chosen columns. */
    columnList?: Partial<IDatasetControlEditColumnsColumnListComponents>;
    /** How a failed column or scope load looks. */
    errorMessage?: Partial<IErrorMessageBarComponents>;
}

/** Props for \`DatasetControl.EditColumns\`; the columns and related entities it offers come from the provider. */
interface IDatasetControlEditColumnsAdapterProps {
    /** Replacements for the editor's pieces. */
    components?: IDatasetControlEditColumnsComponents;
}

/** What the manage views panel is handed. */
interface IDatasetControlUserQueriesManageViewsPanelRenderProps {
    className: string;
    title: string;
    /** What lists the views. */
    children?: React.ReactNode;
    /** The close button. */
    footer: React.ReactNode;
    onDismiss: () => void;
}

/** What the panel's close button is handed. */
interface IDatasetControlUserQueriesCloseButtonRenderProps {
    text: string;
    onClose: () => void;
}

/** The replaceable pieces of the panel the user's views are managed in. */
interface IDatasetControlUserQueriesManageViewsPanelComponents {
    /** The panel; defaults to \`DatasetControl.UserQueries.Ui.ManageViewsPanel.Drawer\`. */
    onRender: (props: IDatasetControlUserQueriesManageViewsPanelRenderProps) => JSX.Element | null;
    /** Defaults to \`DatasetControl.UserQueries.Ui.ManageViewsPanel.CloseButton\`. */
    onRenderCloseButton: (props: IDatasetControlUserQueriesCloseButtonRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the container. */
interface IDatasetControlUserQueriesContainerComponents {
    /** The control's outer box. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** What the placeholder is shaped like. */
interface IDatasetControlUserQueriesSkeletonShimmerProps {
    /** Container height. Left unset, the placeholder is as tall as its rows. */
    height?: string;
    /** Flex spec per column, the first of which is drawn as a control column. Defaults to the six columns */
    columns?: string[];
    /** How many rows the placeholder draws. */
    rowCount?: number;
    /** The ribbon above the columns. */
    showHeader?: boolean;
    /** The bar below the rows, where a record count and the pagination sit. */
    showFooter?: boolean;
}

/** The replaceable pieces of the skeleton. */
interface IDatasetControlUserQueriesSkeletonComponents {
    /** The placeholder itself; defaults to \`DatasetControl.Ui.Skeleton.Shimmer\`. */
    onRender: (props: IDatasetControlUserQueriesSkeletonShimmerProps) => JSX.Element | null;
}

/** Replacements for what the host and the root draw. */
interface IDatasetControlComponents extends Partial<Omit<IRuntimeHostComponents, 'container' | 'placeholder'>> {
    /** The control's box, which the runtime is drawn in. */
    container?: Partial<IDatasetControlUserQueriesContainerComponents>;
    /** What stands in for the parts while the provider loads. */
    skeleton?: Partial<IDatasetControlUserQueriesSkeletonComponents>;
}

/** Replacements for what the Manage views panel draws. */
interface IDatasetControlUserQueriesManageViewsComponents {
    /** The control the views are listed in, and its parts by name. */
    datasetControl?: IDatasetControlComponents & {
        header?: Partial<IDatasetControlHeaderComponents>;
        body?: Partial<IDatasetControlBodyComponents>;
        footer?: Partial<IDatasetControlFooterComponents>;
        ribbon?: IRibbonComponents;
        quickFind?: Partial<IDatasetControlQuickFindComponents>;
        pagination?: Partial<IDatasetControlPaginationComponents>;
    };
    /** The grid of the views. */
    grid?: IGridComponents;
}

/** Replacements for the user queries' UI. */
interface IUserQueriesComponents {
    manageViewsPanel?: Partial<IDatasetControlUserQueriesManageViewsPanelComponents>;
    /** What the panel holds: the control the views are listed in, and its grid. */
    manageViews?: IDatasetControlUserQueriesManageViewsComponents;
}

/** Props for \`DatasetControl.UserQueries\`. */
interface IUserQueriesProps {
    components?: IUserQueriesComponents;
}

interface IDatasetControlUserQueriesManageViewsProps {
    components?: IDatasetControlUserQueriesManageViewsComponents;
}

interface IDatasetControlUserQueriesManageViewsRibbonProps {
    userQueries: any;
    components?: IRibbonComponents;
}

/** Props for the panel the user's views are managed in, as plain UI. */
interface IDatasetControlUserQueriesUiManageViewsPanelProps {
    title: string;
    closeText: string;
    /** What lists the views. */
    children?: React.ReactNode;
    /** Called by the close button and on closing the panel. */
    onDismiss: () => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUserQueriesManageViewsPanelComponents>;
}

/** Props for the control's outer box, as plain UI. */
interface IDatasetControlUiContainerProps {
    /** The skeleton, the error or the parts. */
    children?: React.ReactNode;
    /** \`'100%'\` fills the parent; the content's height when left out. */
    height?: string;
    /** Added to the box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUserQueriesContainerComponents>;
}

/** Props for the placeholder shown while the control loads. */
interface IDatasetControlUiSkeletonProps extends IDatasetControlUserQueriesSkeletonShimmerProps {
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlUserQueriesSkeletonComponents>;
}

/** Props for the header, as plain UI. */
interface IDatasetControlUiHeaderProps {
    /** The start and end regions. */
    children?: React.ReactNode;
    /** Insets the row from the edges, for a control that fills its parent. */
    isPadded?: boolean;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlHeaderComponents>;
}

/** Props for the header's start region, as plain UI. */
interface IDatasetControlUiHeaderStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlHeaderStartComponents>;
}

/** Props for the header's end region, as plain UI. */
interface IDatasetControlUiHeaderEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlHeaderEndComponents>;
}

/** Props for a button in the header. */
interface IDatasetControlUiHeaderButtonProps {
    /** The button's text. */
    text: string;
    /** The Fluent icon's name. */
    iconName: string;
    onClick: () => void;
    disabled?: boolean;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlEditColumnsHeaderButtonComponents>;
}

/** Props for the body, as plain UI. */
interface IDatasetControlUiBodyProps {
    /** What shows the records. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlBodyComponents>;
}

/** Props for the footer, as plain UI. */
interface IDatasetControlUiFooterProps {
    /** The start and end regions. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlFooterComponents>;
}

/** Props for the footer's start region, as plain UI. */
interface IDatasetControlUiFooterStartProps {
    /** The parts drawn against the left. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlFooterStartComponents>;
}

/** Props for the footer's end region, as plain UI. */
interface IDatasetControlUiFooterEndProps {
    /** The parts drawn against the right. */
    children?: React.ReactNode;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlFooterEndComponents>;
}

/** Props for the view switcher, as plain UI. */
interface IDatasetControlUiViewSwitcherProps {
    /** The current view's name. */
    text: string;
    /** The views under their group titles, then the commands under no title. */
    groups: IUiCommandGroup[];
    /** The view drawn as the current one. */
    selectedKey?: string;
    /** Called as the menu opens. */
    onMenuOpen?: () => void;
    disabled?: boolean;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlViewSwitcherComponents2>;
}

/** The strings of the quick find's callout. */
interface IDatasetControlUiQuickFindLabels {
    /** Shown when the query starts with \`*\`. */
    leadingWildcardWarning: string;
    /** The start of the sentence above the columns. */
    columnsHintStart: string;
    /** The bold operator between the columns. */
    columnsHintOperator: string;
    /** The end of the sentence above the columns. */
    columnsHintEnd: string;
}

/** Props for the quick find, as plain UI. */
interface IDatasetControlUiQuickFindProps {
    /** The query in the field. */
    value: string;
    /** Shown while the field is empty. */
    placeholder: string;
    /** The columns a search matches on; the field is disabled without any. */
    columns: IColumn[];
    /** Whether the query starts with a wildcard, which the callout warns about. */
    isLikeQuery: boolean;
    /** Disables the field. */
    disabled?: boolean;
    /** The callout's strings. */
    labels: IDatasetControlUiQuickFindLabels;
    /** Called with what the user typed. */
    onChange: (value: string) => void;
    /** Called on Enter and by the search button. */
    onSearch: () => void;
    /** Called by the clear button. */
    onClear: () => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlQuickFindComponents>;
}

/** Props for the callout that explains how the search matches. */
interface IDatasetControlUiQuickFindCalloutProps {
    /** The element the callout points at. */
    anchor: React.RefObject<HTMLElement>;
    /** The columns a search matches on. */
    columns: IColumn[];
    /** Whether to show the wildcard warning instead of the columns. */
    isLikeQuery: boolean;
    /** The callout's strings. */
    labels: IDatasetControlUiQuickFindLabels;
    /** Called when the callout closes. */
    onDismiss: () => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlQuickFindCalloutComponents>;
}

interface IDatasetControlUiQuickFindCalloutColumnListProps {
    /** The columns a search matches on. */
    columns: IColumn[];
    labels: IDatasetControlUiQuickFindLabels;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlQuickFindColumnListComponents>;
}

interface IDatasetControlUiQuickFindCalloutLikeWarningProps {
    text: string;
    components?: Partial<IDatasetControlQuickFindLikeWarningComponents>;
}

/** Props for the button the quick find draws while it is compact. */
interface IDatasetControlUiQuickFindCompactButtonProps {
    /** The button's tooltip and accessible name. */
    text: string;
    /** Whether the field holds a query, which the button marks with a dot. */
    hasValue?: boolean;
    /** Disables the button. */
    disabled?: boolean;
    /** Expands the search field. */
    onClick: () => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlQuickFindCompactButtonComponents>;
}

/** The strings of the pagination, as plain UI. */
interface IDatasetControlUiPaginationLabels {
    /** The first page button's tooltip. */
    firstPageTooltip: string;
    /** The previous page button's tooltip. */
    previousPageTooltip: string;
    /** The next page button's tooltip. */
    nextPageTooltip: string;
    /** The last page button's tooltip. */
    lastPageTooltip: string;
    /** The text before the page number field. */
    page: string;
    /** The text after the page number field, e.g. "of 52". */
    pageCount?: string;
    /** The page number field's accessible name. */
    pageNumber: string;
}

/** Props for the pagination, as plain UI. */
interface IDatasetControlUiPaginationProps {
    /** Which side the buttons are drawn against; defaults to \`'end'\`. */
    align?: 'start' | 'end';
    /** The page drawn as the current one, counted from 1. */
    pageNumber: number;
    /** Disables the page number field. */
    pageNumberDisabled?: boolean;
    /** Enables the first and previous page buttons. */
    canMovePrevious: boolean;
    /** Enables the next page button. */
    canMoveNext: boolean;
    /** Enables the last page button. */
    canMoveLast: boolean;
    /** The pagination's strings. */
    labels: IDatasetControlUiPaginationLabels;
    /** Called by the first page button. */
    onMoveFirst: () => void;
    /** Called by the previous page button. */
    onMovePrevious: () => void;
    /** Called by the next page button. */
    onMoveNext: () => void;
    /** Called by the last page button. */
    onMoveLast: () => void;
    /** Called with the page the user typed into the page number field. */
    onMoveTo: (pageNumber: number) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlPaginationComponents>;
}

/** Props for the page number field, as plain UI. */
interface IDatasetControlUiPaginationPageNumberFieldProps {
    /** The page drawn as the current one. */
    pageNumber: number;
    /** Names the field for screen readers. */
    ariaLabel: string;
    /** Disables the field. */
    disabled?: boolean;
    /** Called with the page the user typed, on Enter or when the field loses focus. */
    onMoveTo: (pageNumber: number) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlPaginationPageNumberFieldComponents>;
}

/** Props for the page size switcher, as plain UI. */
interface IDatasetControlUiPageSizeSwitcherProps {
    /** Which records the page shows, e.g. "1 - 25 of 120". */
    text: string;
    /** The size drawn as the current one. */
    pageSize: number;
    /** The sizes the menu offers. */
    pageSizes: number[];
    /** The menu's header. */
    title: string;
    /** Disables the button. */
    disabled?: boolean;
    /** Called with the size the user picked. */
    onPageSizeChange: (pageSize: number) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlPageSizeSwitcherComponents>;
}

/** Props for the empty state, as plain UI. */
interface IDatasetControlUiEmptyStateProps {
    /** What is said about there being nothing to show. */
    message: string;
    /** Added to its box. */
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlEmptyStateComponents>;
}

/** Props for the panel the column editor sits in, as plain UI. */
interface IDatasetControlUiEditColumnsPanelProps {
    /** The panel's header. */
    title: string;
    /** The save button's text. */
    saveText: string;
    /** The cancel button's text. */
    cancelText: string;
    /** Disables the save button. */
    isSaveDisabled?: boolean;
    /** Called by the save button. */
    onSave: () => void;
    /** Called by the cancel button and on closing the panel. */
    onDismiss: () => void;
    /** Drawn above the selectors. */
    commands?: IUiCommand[];
    /** The selectors and the column list. */
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlEditColumnsPanelComponents>;
}

interface IDatasetControlUiEditColumnsPanelFooterProps {
    saveText: string;
    cancelText: string;
    /** Disables the save button. */
    isSaveDisabled?: boolean;
    onSave: () => void;
    onCancel: () => void;
    components?: Partial<IDatasetControlEditColumnsPanelFooterComponents>;
}

/** Props for the select the column editor's pickers are built on. */
interface IDatasetControlUiEditColumnsSelectorProps<TOption, IsMulti extends boolean = false> extends Omit<any, 'components'> {
    /** Drawn above the selector. */
    label?: string;
    /** Shown when no option matches. */
    noResultsText: string;
    /** Shown in the menu while the options load. */
    loadingText: string;
    /** What an option's tooltip says; its label when left out. */
    getOptionTooltip?: (option: TOption) => string;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlEditColumnsSelectorComponents<TOption>>;
}

/** Props for the picker of the entity columns are added from, as plain UI. */
interface IDatasetControlUiEditColumnsScopeSelectorProps {
    /** Drawn above the picker. */
    label: string;
    /** The entity picked at first. */
    defaultValue: IAvailableRelatedColumn;
    /** Shown when no entity matches. */
    noResultsText: string;
    /** Shown while the options load. */
    loadingText: string;
    /** What an option shows. */
    getOptionLabel: (scope: IAvailableRelatedColumn) => string;
    /** Loads the entities matching what is typed. */
    loadOptions: (query?: string) => Promise<IAvailableRelatedColumn[]>;
    /** Called with the entity the user picked. */
    onChange: (scope: IAvailableRelatedColumn) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlEditColumnsSelectorComponents<IAvailableRelatedColumn>>;
}

/** Props for the picker of the column to add, as plain UI. */
interface IDatasetControlUiEditColumnsColumnSelectorProps {
    /** The columns already chosen, hidden from the options. */
    value: IColumn[];
    /** Shown while nothing is typed. */
    placeholder: string;
    /** Shown when no column matches. */
    noResultsText: string;
    /** Shown while the options load. */
    loadingText: string;
    /** Stands in for a column without a name. */
    noNameText: string;
    /** What an option's tooltip says. */
    getOptionTooltip: (column: IColumn) => string;
    /** Whether the menu opens as soon as the picker mounts. */
    openMenuOnMount?: boolean;
    /** Loads the columns matching what is typed. */
    loadOptions: (query?: string) => Promise<IColumn[]>;
    /** Called with the column the user picked. */
    onAdd: (column: IColumn) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlEditColumnsSelectorComponents<IColumn>>;
}

/** Props for the list of chosen columns, as plain UI. */
interface IDatasetControlUiEditColumnsColumnListProps {
    /** The chosen columns, in order. */
    columns: IEditColumnsListColumn[];
    /** The column scrolled into view, e.g. the one just added. */
    scrollToName?: string;
    /** Puts the column where \`targetName\` is. */
    onMove: (name: string, targetName: string) => void;
    /** Replacements for its slots. */
    components?: Partial<IDatasetControlEditColumnsColumnListComponents>;
}

interface IDatasetControlUiEditColumnsColumnListColumnProps extends IEditColumnsListColumn {
    components?: Partial<IDatasetControlEditColumnsListColumnComponents>;
}

/** What the ribbon's command bar is handed. */
interface IRibbonUiCommandBarRenderProps2 {
    className: string;
    commands: IUiCommand[];
    /** Which side the commands are drawn against. */
    align: 'start' | 'end';
    /** Put on the icon of a command drawn from an \`iconUrl\`. */
    imageIconClassName: string;
}

/** The replaceable pieces of the ribbon's command bar. */
interface IRibbonUiCommandBarComponents2 {
    /** The commands; defaults to \`Ribbon.Ui.CommandBar.Commands\`. */
    onRender: (props: IRibbonUiCommandBarRenderProps2) => JSX.Element | null;
}

interface IRibbonUiCommandBarProps {
    commands: IUiCommand[];
    /** Which side the commands are drawn against; defaults to \`'start'\`. */
    align?: 'start' | 'end';
    className?: string;
    components?: Partial<IRibbonUiCommandBarComponents2>;
}

/** What the ribbon's shimmer is handed. */
interface IRibbonUiShimmerRenderProps2 extends IUiShimmerRenderProps {
    /** In pixels. */
    width: number;
}

/** The replaceable pieces of the ribbon's shimmer. */
interface IRibbonUiShimmerComponents2 {
    /** The placeholder drawn in place of the commands; defaults to \`Ribbon.Ui.Shimmer.Bar\`. */
    onRender: (props: IRibbonUiShimmerRenderProps2) => JSX.Element | null;
}

interface IRibbonUiShimmerProps {
    /** Which side the shimmer is drawn against; defaults to \`'start'\`. */
    align?: 'start' | 'end';
    className?: string;
    components?: Partial<IRibbonUiShimmerComponents2>;
}

/** What the completion checkbox's button is handed. */
interface IChecklistCompletionCellCompletionCheckboxRenderProps extends IUiCheckboxRenderProps {
    /** Its tooltip. */
    title: string;
    children: React.ReactNode;
}

/** What the check is handed. */
interface IChecklistCompletionCellCheckboxCheckRenderProps {
    className: string;
    checked: boolean;
    /** Whether the user just ticked it, so it pops. */
    isPopping: boolean;
}

/** The replaceable pieces of the completion checkbox. */
interface IChecklistCompletionCellCompletionCheckboxComponents {
    /** Defaults to \`Checklist.Ui.CompletionCheckbox.Button\`. */
    onRender: (props: IChecklistCompletionCellCompletionCheckboxRenderProps) => JSX.Element | null;
    /** Defaults to \`Checklist.Ui.CompletionCheckbox.Check\`. */
    onRenderCheck: (props: IChecklistCompletionCellCheckboxCheckRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the completion cell, by the part they belong to. */
interface IChecklistCompletionCellComponents2 extends IGridCellRendererComponents {
    /** The check an item is ticked off with. */
    checkbox?: Partial<IChecklistCompletionCellCompletionCheckboxComponents>;
}

interface IChecklistCompletionCellProps extends ICellRendererParams<IRecord> {
    components?: IChecklistCompletionCellComponents2;
}

/** What an item's name is handed. */
interface IChecklistNameCellRenderProps {
    /** Carries the strike-through once the item is finished. */
    className: string;
    isCompleted: boolean;
    children?: React.ReactNode;
}

/** The replaceable pieces of an item's name. */
interface IChecklistNameCellComponents3 {
    /** The box the name is drawn in; defaults to \`Checklist.Ui.NameCell.Box\`. */
    onRender: (props: IChecklistNameCellRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the name cell, by the part they belong to. */
interface IChecklistNameCellComponents2 extends IGridCellRendererComponents {
    /** The struck-through name. */
    name?: Partial<IChecklistNameCellComponents3>;
}

interface IChecklistNameCellProps extends ICellRendererParams<IRecord> {
    components?: IChecklistNameCellComponents2;
}

interface IChecklistUiCompletionCheckboxProps {
    isChecked: boolean;
    /** Its accessible name and tooltip. */
    label: string;
    onToggle: () => void;
    disabled?: boolean;
    components?: Partial<IChecklistCompletionCellCompletionCheckboxComponents>;
}

interface IChecklistUiNameCellProps {
    className?: string;
    children?: React.ReactNode;
    /** Strikes the name through. */
    isCompleted: boolean;
    components?: Partial<IChecklistNameCellComponents3>;
}

interface ITaskGridDatasetControlTaskDatasetControlProps extends Omit<IDatasetControlProps<ITaskViewData>, 'onLoad' | 'modules'> {
    /** The New command and the add-subtask buttons. */
    enableCreation?: boolean;
    /** Where among its parent's children a new task goes, \`first\` by default. */
    defaultCreatePosition?: TaskCreatePosition;
    /** The Edit command, and editing tasks in the grid and in their forms. */
    enableEditing?: boolean;
    /** The Delete command. */
    enableDeletion?: boolean;
    /** The control's modules, read on every mount. */
    modules?: IDatasetControlModule[];
    /** Returns the store, field mapping and views on every mount. */
    onLoad: (taskRuntime: ITaskRuntime) => ITaskGridLoadResult | Promise<ITaskGridLoadResult>;
}

/** What the settings menu is handed. */
interface ITaskGridDatasetControlSettingsRenderProps {
    className: string;
    text: string;
    /** Whether only the icon is drawn, with the text as a tooltip. */
    isCompact: boolean;
    /** The toggles, each \`checked\` while it is on. */
    commands: IUiCommand[];
    disabled?: boolean;
    onMenuOpen?: () => void;
}

/** The replaceable pieces of the settings menu. */
interface ITaskGridDatasetControlSettingsComponents {
    /** Defaults to \`TaskGrid.Ui.DatasetControl.Settings.Button\`. */
    onRender: (props: ITaskGridDatasetControlSettingsRenderProps) => JSX.Element | null;
}

/** Props for \`TaskGrid.DatasetControl.Settings\`. */
interface ITaskGridDatasetControlSettingsProps {
    /** The Show hierarchy toggle, on unless set to \`false\`. */
    enableShowHierarchy?: boolean;
    /** The Hide inactive tasks toggle, on unless set to \`false\`. */
    enableHideInactiveTasks?: boolean;
    components?: Partial<ITaskGridDatasetControlSettingsComponents>;
}

/** Props for \`TaskGrid.DatasetControl.PageSizeSwitcher\`. */
interface ITaskGridDatasetControlPageSizeSwitcherProps extends Omit<React.ComponentProps<typeof DatasetControl.PageSizeSwitcher>, 'pageSizes'> {}

/** Props for \`TaskGrid.DatasetControl.Ribbon\`. */
type ITaskGridDatasetControlRibbonProps = React.ComponentProps<typeof DatasetControl.Ribbon>;

/** What a tree cell's indent is handed. */
interface ITaskGridTreeCellIndentRenderProps {
    className: string;
    /** How deep in the tree the task is. */
    level: number;
    /** Whether the chevron follows the indent. */
    hasToggle: boolean;
}

/** The replaceable pieces of a tree cell's indent. */
interface ITaskGridTreeCellIndentComponents {
    onRender: (props: ITaskGridTreeCellIndentRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the subject cell, by the part they belong to. */
interface ITaskGridTreeCellComponents2 extends IGridCellRendererComponents {
    /** The room that shows how deep in the tree the task is. */
    indent?: Partial<ITaskGridTreeCellIndentComponents>;
    /** The chevron that opens and closes the task. */
    toggle?: React.ComponentProps<typeof Grid.Grouping.Ui.Toggle>['components'];
}

interface ITaskGridTreeCellProps extends ICellRendererParams<IRecord> {
    components?: ITaskGridTreeCellComponents2;
}

/** The replaceable pieces of the expand and collapse all header, by the part they belong to. */
interface ITaskGridExpansionHeaderComponents {
    expandCollapse?: React.ComponentProps<typeof Grid.Grouping.Ui.ExpandCollapse>['components'];
}

interface ITaskGridExpansionHeaderProps extends IColumnHeaderParams {
    components?: ITaskGridExpansionHeaderComponents;
}

/** Props for . */
interface ITaskGridTaskCommandsCellProps extends React.ComponentProps<typeof Grid.Cell.EmptyRenderer> {}

/** What the percent complete bar is handed. */
interface ITaskGridPercentCompleteCellProgressRenderProps {
    className: string;
    /** From 0 to 100. */
    percent: number;
}

/** The replaceable pieces of the percent complete bar. */
interface ITaskGridPercentCompleteCellProgressComponents {
    /** Defaults to \`TaskGrid.Ui.PercentCompleteCell.Progress.Bar\`. */
    onRender: (props: ITaskGridPercentCompleteCellProgressRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the percent complete cell, by the part they belong to. */
interface ITaskGridPercentCompleteCellComponents2 extends IGridCellRendererComponents {
    /** The bar drawn while the cell is not being edited. */
    progress?: Partial<ITaskGridPercentCompleteCellProgressComponents>;
}

interface ITaskGridPercentCompleteCellProps extends ICellRendererParams<IRecord> {
    components?: ITaskGridPercentCompleteCellComponents2;
}

/** What the link icon is handed. */
interface ITaskGridDependenciesUiCountIconRenderProps {
    className: string;
}

/** What the arrow is handed. */
interface ITaskGridDependenciesUiCountArrowRenderProps {
    className: string;
    direction: 'predecessors' | 'successors';
}

/** What the number is handed. */
interface ITaskGridDependenciesUiCountTextRenderProps {
    className: string;
    count: number;
}

/** The replaceable pieces of . */
interface ITaskGridDependenciesUiCountComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`TaskGrid.Dependencies.Ui.Count.Icon\`. */
    onRenderIcon: (props: ITaskGridDependenciesUiCountIconRenderProps) => JSX.Element | null;
    /** Points down for predecessors and up for successors; defaults to \`TaskGrid.Dependencies.Ui.Count.Arrow\`. */
    onRenderArrow: (props: ITaskGridDependenciesUiCountArrowRenderProps) => JSX.Element | null;
    /** Defaults to \`TaskGrid.Dependencies.Ui.Count.Count\`. */
    onRenderCount: (props: ITaskGridDependenciesUiCountTextRenderProps) => JSX.Element | null;
}

interface ITaskGridDependenciesUiCountProps {
    direction: 'predecessors' | 'successors';
    count: number;
    components?: Partial<ITaskGridDependenciesUiCountComponents>;
}

/** What the icon is handed. */
interface ITaskGridTaskChecklistUiProgressIconRenderProps {
    className: string;
    /** Whether every item is done. */
    isCompleted: boolean;
}

/** What the text is handed. */
interface ITaskGridTaskChecklistUiProgressTextRenderProps {
    className: string;
    completedCount: number;
    totalCount: number;
}

/** The replaceable pieces of . */
interface ITaskGridTaskChecklistUiProgressComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`TaskGrid.TaskChecklist.Ui.Progress.Icon\`. */
    onRenderIcon: (props: ITaskGridTaskChecklistUiProgressIconRenderProps) => JSX.Element | null;
    /** Such as \`2/5\`; defaults to \`TaskGrid.TaskChecklist.Ui.Progress.Text\`. */
    onRenderText: (props: ITaskGridTaskChecklistUiProgressTextRenderProps) => JSX.Element | null;
}

interface ITaskGridTaskChecklistUiProgressProps {
    completedCount: number;
    totalCount: number;
    components?: Partial<ITaskGridTaskChecklistUiProgressComponents>;
}

/** Props for . */
interface ITaskGridLookupManyUiPillProps {
    reference: ComponentFramework.EntityReference;
    /** Opens the record, plain text without it. */
    onOpen?: (reference: ComponentFramework.EntityReference) => void;
    /** Removes the record, no remove button without it. */
    onRemove?: (reference: ComponentFramework.EntityReference) => void;
    /** The remove button's accessible name. */
    removeText?: string;
    /** The colour it is tinted with, the theme's neutral one by default. */
    color?: string;
    className?: string;
    /** The pieces of the option tag it is drawn as. */
    components?: Partial<IFieldOptionSetComponents>;
}

/** Props for . */
interface ITaskGridLookupManyUiPillColorfulProps extends ITaskGridLookupManyUiPillProps {
    /** The record field holding the pill's colour, \`color\` by default. */
    colorPropertyName?: string;
}

/** Props for . */
interface ITaskGridLookupManyUiPillPersonProps extends ITaskGridLookupManyUiPillProps {
    /** The record field holding the person's picture, \`imageurl\` by default. */
    imageUrlPropertyName?: string;
}

/** What the pills' root is handed. */
interface ITaskGridLookupManyUiPillsRenderProps {
    className: string;
    /** The element measured for how many pills fit. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
}

/** What the \`+N\` of the records that do not fit is handed. */
interface ITaskGridLookupManyUiPillsOverflowRenderProps {
    className: string;
    count: number;
    /** The records it stands for, shown when pointed at; absent while it is measured. */
    list?: JSX.Element | null;
}

/** The replaceable pieces of . */
interface ITaskGridLookupManyUiPillsComponents {
    onRender: (props: ITaskGridLookupManyUiPillsRenderProps) => JSX.Element | null;
    /** One record, also the ones listed under the overflow; defaults to \`TaskGrid.LookupMany.Ui.Pill\`. */
    onRenderPill: (props: ITaskGridLookupManyUiPillProps) => JSX.Element;
    /** Defaults to \`TaskGrid.LookupMany.Ui.Pills.Overflow\`. */
    onRenderOverflow: (props: ITaskGridLookupManyUiPillsOverflowRenderProps) => JSX.Element | null;
    /** What the records under the overflow are listed in. */
    onRenderOverflowList: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for . */
interface ITaskGridLookupManyUiPillsProps {
    value: ComponentFramework.EntityReference[];
    /** Opens a pill's record, plain text without it. */
    onOpen?: (reference: ComponentFramework.EntityReference) => void;
    components?: Partial<ITaskGridLookupManyUiPillsComponents>;
}

type ITaskGridLookupManyUiSelectReference = ComponentFramework.EntityReference;

type ITaskGridLookupManyUiSelectReference2 = ComponentFramework.EntityReference;

/** What the picker is handed. */
interface ITaskGridLookupManyUiSelectRenderProps {
    value: ITaskGridLookupManyUiSelectReference2[];
    disabled?: boolean;
    autoFocus?: boolean;
    placeholder: string;
    /** What the search starts with. */
    defaultSearchQuery?: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** Draws as a field whose records open in a popup over the page. */
    isMenuPopup: boolean;
    /** Returns the records matching what the user typed. */
    search: (query: string) => Promise<ITaskGridLookupManyUiSelectReference2[]>;
    /** Gives the record's id, the same for a picked and an offered record. */
    getId: (reference: ITaskGridLookupManyUiSelectReference2) => string;
    onChange: (value: ITaskGridLookupManyUiSelectReference2[]) => void;
    /** Draws a picked record. */
    renderPill: (reference: ITaskGridLookupManyUiSelectReference2, disabled: boolean) => React.ReactNode;
    /** Draws an offered record's content. */
    renderOption: (reference: ITaskGridLookupManyUiSelectReference2) => React.ReactNode;
}

/** What an offered record's content is handed. */
interface ITaskGridLookupManyUiSelectOptionRenderProps {
    reference: ITaskGridLookupManyUiSelectReference2;
    text: string;
}

/** The replaceable pieces of . */
interface ITaskGridLookupManyUiSelectComponents {
    /** Defaults to \`TaskGrid.LookupMany.Ui.Select.Picker\`. */
    onRender: (props: ITaskGridLookupManyUiSelectRenderProps) => JSX.Element | null;
    /** One picked record, handed \`onRemove\`; defaults to \`TaskGrid.LookupMany.Ui.Pill\`. */
    onRenderPill: (props: ITaskGridLookupManyUiPillProps) => JSX.Element;
    /** One offered record's content; defaults to \`TaskGrid.LookupMany.Ui.Select.Option\`. */
    onRenderOption: (props: ITaskGridLookupManyUiSelectOptionRenderProps) => JSX.Element;
}

/** Props for . */
interface ITaskGridLookupManyUiSelectProps {
    /** Searched as the user types, for the records that can be picked. */
    dataProvider?: IDataProvider;
    value?: ITaskGridLookupManyUiSelectReference[];
    disabled?: boolean;
    autoFocus?: boolean;
    /** What the search starts with, such as the key that opened the picker. */
    defaultSearchQuery?: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** The accessible name of a pick's remove button. */
    getRemoveText: (reference: ITaskGridLookupManyUiSelectReference) => string;
    components?: Partial<ITaskGridLookupManyUiSelectComponents>;
    placeholder?: string;
    /** Draws as a field whose records open in a popup over the page. */
    isMenuPopup?: boolean;
    onChange?: (value: ITaskGridLookupManyUiSelectReference[]) => void;
}

/** Props for . */
interface ITaskGridLookupManyUiSelectColorfulOptionProps extends ITaskGridLookupManyUiSelectOptionRenderProps {
    /** The record field holding its colour, \`color\` by default. */
    colorPropertyName?: string;
}

/** Props for . */
interface ITaskGridLookupManyUiSelectPersonOptionProps extends ITaskGridLookupManyUiSelectOptionRenderProps {
    /** The record field holding the person's picture, \`imageurl\` by default. */
    imageUrlPropertyName?: string;
}

/** What the popup is handed. */
interface ITaskGridLookupManyUiEditorPopupRenderProps {
    className: string;
    /** What the popup is sized and moved by. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** The replaceable pieces of . */
interface ITaskGridLookupManyUiEditorPopupComponents {
    onRender: (props: ITaskGridLookupManyUiEditorPopupRenderProps) => JSX.Element | null;
}

interface ITaskGridLookupManyUiEditorPopupProps {
    /** The width of the cell it pops out over. */
    cellWidth: number;
    children?: React.ReactNode;
    components?: Partial<ITaskGridLookupManyUiEditorPopupComponents>;
}

/** What the chosen operator compares with. */
type LookupManyFilterValueKind = 'records' | 'text' | 'none';

type ITaskGridLookupManyUiFilterReference = ComponentFramework.EntityReference;

/** What the operator picker is handed. */
interface ITaskGridLookupManyUiFilterOperatorRenderProps {
    /** What the default field control is drawn with. */
    context: IOptionSet['context'];
    operators: {
        value: number;
        label: string;
    }[];
    operator: number;
    onChange: (operator: number) => void;
}

/** What the text the operator compares with is handed. */
interface ITaskGridLookupManyUiFilterTextRenderProps {
    /** What the default field control is drawn with. */
    context: IOptionSet['context'];
    text: string;
    onChange: (text: string) => void;
}

/** What the apply button is handed. */
interface ITaskGridLookupManyUiFilterApplyButtonRenderProps {
    text: string;
    onApply: () => void;
}

/** What the clear button is handed. */
interface ITaskGridLookupManyUiFilterClearButtonRenderProps {
    text: string;
    disabled: boolean;
    onClear: () => void;
}

/** The replaceable pieces of the filter's buttons. */
interface ITaskGridLookupManyUiFilterButtonsComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`TaskGrid.LookupMany.Ui.Filter.Buttons.ApplyButton\`. */
    onRenderApplyButton: (props: ITaskGridLookupManyUiFilterApplyButtonRenderProps) => JSX.Element | null;
    /** Defaults to \`TaskGrid.LookupMany.Ui.Filter.Buttons.ClearButton\`. */
    onRenderClearButton: (props: ITaskGridLookupManyUiFilterClearButtonRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of . */
interface ITaskGridLookupManyUiFilterComponents {
    /** Holds the operator, the value and the buttons. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`TaskGrid.LookupMany.Ui.Filter.Operator\`. */
    onRenderOperator: (props: ITaskGridLookupManyUiFilterOperatorRenderProps) => JSX.Element | null;
    /** Holds what the operator compares with. */
    onRenderValue: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The text compared with, for operators that compare with text; defaults to \`TaskGrid.LookupMany.Ui.Filter.Text\`. */
    onRenderText: (props: ITaskGridLookupManyUiFilterTextRenderProps) => JSX.Element | null;
    /** The callout the filter is drawn in. */
    callout?: React.ComponentProps<typeof Grid.Filtering.Ui.Callout>['components'];
    /** The picker of the records compared with. */
    select?: Partial<ITaskGridLookupManyUiSelectComponents>;
    /** Apply and Clear. */
    buttons?: Partial<ITaskGridLookupManyUiFilterButtonsComponents>;
}

interface ITaskGridLookupManyUiFilterProps {
    target?: HTMLElement;
    title: string;
    /** What the operator and text controls are drawn with. */
    context: IOptionSet['context'];
    operators: {
        value: number;
        label: string;
    }[];
    operator: number;
    valueKind: LookupManyFilterValueKind;
    /** Searched as the user types, for the records that can be picked. */
    dataProvider?: IDataProvider;
    records: ITaskGridLookupManyUiFilterReference[];
    text: string;
    applyText: string;
    clearText: string;
    noRecordsFoundText: string;
    loadingText: string;
    /** The accessible name of a picked record's remove button. */
    getRemoveText: (reference: ITaskGridLookupManyUiFilterReference) => string;
    isClearDisabled: boolean;
    components?: Partial<ITaskGridLookupManyUiFilterComponents>;
    onOperatorChange: (operator: number) => void;
    onRecordsChange: (records: ITaskGridLookupManyUiFilterReference[]) => void;
    onTextChange: (text: string) => void;
    onApply: () => void;
    onClear: () => void;
    onDismiss: () => void;
}

interface ITaskGridLookupManyUiFilterButtonsProps {
    applyText: string;
    clearText: string;
    isClearDisabled: boolean;
    onApply: () => void;
    onClear: () => void;
    components?: Partial<ITaskGridLookupManyUiFilterButtonsComponents>;
}

interface ITaskGridTemplatesTemplateSelectorProps {
    onTemplateSelected: (templateId: string) => void;
}

/** The replaceable pieces of . */
interface ITaskGridTemplatesRecordSelectorFrameComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** What the list is handed. */
interface ITaskGridTemplatesRecordSelectorListRenderProps {
    className: string;
    recordCount: number;
    recordHeight: number;
    height: number;
    width: number;
    /** Draws the record at \`index\`, placed by \`style\` in the virtualized list. */
    renderRecord: (index: number, style: React.CSSProperties) => React.ReactNode;
}

/** What one record is handed. */
interface ITaskGridTemplatesRecordSelectorListRecordRenderProps {
    className: string;
    /** Where the virtualized list places it. */
    style: React.CSSProperties;
    text?: string;
    iconName?: string;
    onSelect: () => void;
}

/** The replaceable pieces of . */
interface ITaskGridTemplatesRecordSelectorListComponents {
    /** Defaults to \`TaskGrid.Templates.Ui.RecordSelector.List.Window\`. */
    onRender: (props: ITaskGridTemplatesRecordSelectorListRenderProps) => JSX.Element | null;
    /** What picks one record; defaults to \`TaskGrid.Templates.Ui.RecordSelector.List.Record\`. */
    onRenderRecord: (props: ITaskGridTemplatesRecordSelectorListRecordRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of , by the part they belong to. */
interface ITaskGridTemplatesRecordSelectorComponents {
    frame?: Partial<ITaskGridTemplatesRecordSelectorFrameComponents>;
    list?: Partial<ITaskGridTemplatesRecordSelectorListComponents>;
}

interface ITaskGridTemplatesRecordSelectorProps {
    /** The records to offer, searched and paged through the provider itself. */
    createProvider: () => IDataProvider;
    /** Called with the chosen record's id. */
    onRecordSelected: (recordId: string) => void;
    labels?: {
        searchPlaceholder?: string;
        noRecordsFound?: string;
    };
    components?: ITaskGridTemplatesRecordSelectorComponents;
}

/** The slots that fit a dataset control's parts into the frame. */
interface ITaskGridTemplatesUiRecordSelectorFrameParts {
    header: NonNullable<React.ComponentProps<typeof DatasetControl.Ui.Header>['components']>;
    quickFind: NonNullable<React.ComponentProps<typeof DatasetControl.Ui.QuickFind>['components']>;
}

interface ITaskGridTemplatesUiRecordSelectorFrameProps {
    /** Handed the slots the dataset control's parts take. */
    children: (parts: ITaskGridTemplatesUiRecordSelectorFrameParts) => React.ReactNode;
    components?: Partial<ITaskGridTemplatesRecordSelectorFrameComponents>;
}

interface ITaskGridTemplatesUiRecordSelectorListRecordListItem {
    id: string;
    name?: string;
}

interface ITaskGridTemplatesUiRecordSelectorListProps {
    records: ITaskGridTemplatesUiRecordSelectorListRecordListItem[];
    onRecordSelected: (recordId: string) => void;
    components?: Partial<ITaskGridTemplatesRecordSelectorListComponents>;
}

interface ITaskGridUiDatasetControlSettingsProps {
    /** The button's text, only its tooltip while the header is compact. */
    text: string;
    /** The toggles. */
    commands: IUiCommand[];
    disabled?: boolean;
    /** Called as the menu opens. */
    onMenuOpen?: () => void;
    components?: Partial<ITaskGridDatasetControlSettingsComponents>;
}

interface ITaskGridUiTreeCellIndentProps {
    /** How deep in the tree the task is. */
    level: number;
    /** Whether the chevron follows the indent. */
    hasToggle: boolean;
    components?: Partial<ITaskGridTreeCellIndentComponents>;
}

interface ITaskGridUiPercentCompleteCellProgressProps {
    /** From 0 to 100. */
    value: number;
    components?: Partial<ITaskGridPercentCompleteCellProgressComponents>;
}

/** The replaceable pieces of the element a task's row commands are drawn in. */
type ITaskGridUiTaskCommandsCellContainerComponents = Pick<Required<NonNullable<React.ComponentProps<typeof Grid.Ui.Cell.Commands>['components']>>, 'onRender'>;

interface ITaskGridUiTaskCommandsCellContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    components?: Partial<ITaskGridUiTaskCommandsCellContainerComponents>;
}

/** The replaceable pieces of a task's row commands bar. */
type ITaskGridUiTaskCommandsCellCommandBarComponents = Pick<Required<NonNullable<React.ComponentProps<typeof Grid.Ui.Cell.Commands>['components']>>, 'onRenderCommandBar'>;

interface ITaskGridUiTaskCommandsCellCommandBarProps extends React.ComponentProps<typeof Grid.Ui.Cell.Commands.CommandBar> {
    components?: Partial<ITaskGridUiTaskCommandsCellCommandBarComponents>;
}

/** What the chart is drawn into is handed. */
interface ITaskGanttChartElementRenderProps {
    className: string;
    /** The element the chart library draws into. */
    chartRef: any;
}

/** The replaceable pieces of the Gantt's chart area. */
interface ITaskGanttChartComponents {
    /** Holds the chart and what is laid over it. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    onRenderChart: (props: ITaskGanttChartElementRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of the cover over the Gantt. */
interface ITaskGanttOverlayComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** What the placeholder is shaped like. */
interface ITaskGanttSkeletonShimmerProps {
    /** The height of the time scale (default \`42\`). */
    scaleHeight?: number;
    /** The height of a row (default \`42\`). */
    rowHeight?: number;
    /** How many rows the placeholder draws. */
    rowCount?: number;
}

/** The replaceable pieces of the Gantt's skeleton. */
interface ITaskGanttSkeletonComponents {
    /** Holds the placeholder, laid over the chart. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The placeholder itself; defaults to \`TaskGantt.Ui.Skeleton.Shimmer\`. */
    onRenderSkeleton: (props: ITaskGanttSkeletonShimmerProps) => JSX.Element | null;
}

/** The replaceable pieces of the Gantt, by the part they belong to. */
interface ITaskGanttComponents {
    /** The area the chart is drawn into. */
    chart?: Partial<ITaskGanttChartComponents>;
    /** The cover the \`overlay\` service shows over the chart. */
    overlay?: Partial<ITaskGanttOverlayComponents>;
    /** What covers the chart until it is drawn. */
    skeleton?: Partial<ITaskGanttSkeletonComponents>;
}

interface ITaskGanttProps {
    /** Read once, at mount; must include a library module. */
    modules: IGanttModule[];
    /** Where the zoom is kept per view, read once at mount. */
    stateKey?: string;
    /** How far the timeline scrolls (default today ± 25 years), widened to fit the tasks. */
    timelineLimits?: {
        start?: Dayjs;
        end?: Dayjs;
    };
    components?: ITaskGanttComponents;
    /** Called with the runtime of each mount, before its init; add hooks and subscribe here. */
    onSetup?: (gantt: IGantt) => void;
    /** Called once per mount when the control has loaded and is drawn. */
    onReady?: (gantt: IGantt) => void;
}

/** What the slider is handed. */
interface ITaskGanttZoomSliderInputRenderProps {
    className: string;
    value: number;
    min: number;
    max: number;
    step: number;
    disabled?: boolean;
    ariaLabel?: string;
    onChange: (value: number) => void;
}

/** What a zoom button is handed. */
interface ITaskGanttZoomSliderZoomButtonRenderProps {
    className: string;
    /** Which way it zooms. */
    direction: 'out' | 'in';
    /** Its accessible name and tooltip. */
    title?: string;
    disabled?: boolean;
    /** Zooms by one step, unless a hold has already zoomed. */
    onStep: () => void;
    /** Starts zooming repeatedly while held. */
    onHoldStart: () => void;
    onHoldEnd: () => void;
}

/** The replaceable pieces of the zoom slider. */
interface ITaskGanttZoomSliderComponents {
    /** Holds the buttons and the slider between them. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`TaskGantt.Ui.ZoomSlider.Slider\`. */
    onRenderSlider: (props: ITaskGanttZoomSliderInputRenderProps) => JSX.Element | null;
    /** The buttons that zoom out and in by a step; defaults to \`TaskGantt.Ui.ZoomSlider.ZoomButton\`. */
    onRenderZoomButton: (props: ITaskGanttZoomSliderZoomButtonRenderProps) => JSX.Element | null;
}

interface ITaskGanttZoomSliderProps {
    components?: Partial<ITaskGanttZoomSliderComponents>;
}

/** What holds both panes is handed. */
interface ITaskGanttSplitRenderProps {
    className: string;
    children: React.ReactNode;
    /** Reports the Gantt's share of the width in percent as the user drags. */
    onResize: (ganttSize: number) => void;
}

/** What a pane is handed. */
interface ITaskGanttSplitPaneRenderProps {
    className: string;
    pane: 'grid' | 'gantt';
    /** Its share of the width in percent at mount. */
    defaultSize: number;
    children: React.ReactNode;
}

/** What the handle between the panes is handed. */
interface ITaskGanttSplitHandleRenderProps {
    className: string;
}

/** The replaceable pieces of the split between the grid and the Gantt. */
interface ITaskGanttSplitComponents {
    /** Holds both panes and the handle between them; defaults to \`TaskGantt.Ui.Split.Group\`. */
    onRender: (props: ITaskGanttSplitRenderProps) => JSX.Element | null;
    /** The grid's pane, then the Gantt's; defaults to \`TaskGantt.Ui.Split.Pane\`. */
    onRenderPane: (props: ITaskGanttSplitPaneRenderProps) => JSX.Element | null;
    /** Defaults to \`TaskGantt.Ui.Split.Handle\`. */
    onRenderHandle: (props: ITaskGanttSplitHandleRenderProps) => JSX.Element | null;
}

interface ITaskGanttSplitProps {
    /** The grid first, then the Gantt. */
    children: [
        React.ReactNode,
        React.ReactNode
    ];
    /** Where the Gantt's share of the width is kept per view, read once at mount. */
    stateKey?: string;
    /** The Gantt's share of the width, in percent, until the user resizes it. */
    defaultGanttSize?: number;
    components?: Partial<ITaskGanttSplitComponents>;
}

interface ITaskGanttOverlayLayerProps {
    components?: Partial<ITaskGanttOverlayComponents>;
}

interface ITaskGanttSkeletonLayerProps {
    components?: Partial<ITaskGanttSkeletonComponents>;
}

/** Which side of its line a chip runs to. */
type MarkerChipDirection = 'right' | 'left';

/** Where a marker's chip sits on the scale. */
interface ITaskGanttMarkersMarkerChipPlacement {
    row: number;
    direction: MarkerChipDirection;
    /** Set only when the scale has no room for the whole chip. */
    maxWidth?: number;
}

interface ITaskGanttMarkersMarkerProps {
    marker: IMarker;
    chart: any;
    /** Where the marker's date is on the timeline. */
    left: number;
    chip: ITaskGanttMarkersMarkerChipPlacement;
    /** The height of one row of chips. */
    rowHeight: number;
    measureRef: any;
}

/** The replaceable pieces of the layer the markers are drawn in. */
interface ITaskGanttMarkersUiLayerComponents {
    /** Covers the timeline and holds every marker. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface ITaskGanttMarkersUiLayerProps {
    /** The markers. */
    children?: React.ReactNode;
    components?: Partial<ITaskGanttMarkersUiLayerComponents>;
}

/** What the marker's column is handed. */
interface ITaskGanttMarkersUiColumnRenderProps {
    className: string;
    /** Its offset at the marker's date. */
    left: number;
    children?: React.ReactNode;
}

/** The replaceable pieces of the column that places one marker. */
interface ITaskGanttMarkersUiColumnComponents {
    /** Sits at the marker's date and holds its track and scale; defaults to \`TaskGantt.Markers.Ui.Column.Box\`. */
    onRender: (props: ITaskGanttMarkersUiColumnRenderProps) => JSX.Element | null;
}

interface ITaskGanttMarkersUiColumnProps {
    /** Where the marker's date is on the timeline, in pixels. */
    left: number;
    /** The track and the scale. */
    children?: React.ReactNode;
    components?: Partial<ITaskGanttMarkersUiColumnComponents>;
}

/** What the marker's track is handed. */
interface ITaskGanttMarkersUiTrackRenderProps {
    className: string;
    /** The height of the time scale it starts under. */
    scaleHeight: number;
    children?: React.ReactNode;
}

/** The replaceable pieces of the track a marker's line runs in. */
interface ITaskGanttMarkersUiTrackComponents {
    /** Runs from the scale's bottom edge to the bottom of the timeline; defaults to \`TaskGantt.Markers.Ui.Track.Box\`. */
    onRender: (props: ITaskGanttMarkersUiTrackRenderProps) => JSX.Element | null;
}

interface ITaskGanttMarkersUiTrackProps {
    scaleHeight: number;
    /** The line. */
    children?: React.ReactNode;
    components?: Partial<ITaskGanttMarkersUiTrackComponents>;
}

/** What the marker's scale is handed. */
interface ITaskGanttMarkersUiScaleRenderProps {
    className: string;
    /** The height of the time scale. */
    scaleHeight: number;
    /** The row the chip sits in, counted up from the scale's bottom. */
    row: number;
    /** The height of one row of chips. */
    rowHeight: number;
    direction: MarkerChipDirection;
    children?: React.ReactNode;
}

/** The replaceable pieces of the part of a column on the scale. */
interface ITaskGanttMarkersUiScaleComponents {
    /** As tall as the scale, holding the chip in its row; defaults to \`TaskGantt.Markers.Ui.Scale.Box\`. */
    onRender: (props: ITaskGanttMarkersUiScaleRenderProps) => JSX.Element | null;
}

interface ITaskGanttMarkersUiScaleProps {
    scaleHeight: number;
    /** The row the chip sits in, counted up from the scale's bottom. */
    row?: number;
    /** The height of one row of chips. */
    rowHeight?: number;
    direction?: MarkerChipDirection;
    /** The chip. */
    children?: React.ReactNode;
    components?: Partial<ITaskGanttMarkersUiScaleComponents>;
}

type MarkerLineStyle = 'solid' | 'dotted';

/** What a marker's line is handed. */
interface ITaskGanttMarkersUiLineRenderProps {
    className: string;
    /** The colour its chip is filled with. */
    color: string;
    lineStyle: MarkerLineStyle;
}

/** The replaceable pieces of a marker's line. */
interface ITaskGanttMarkersUiLineComponents {
    /** The line itself, down the whole timeline; defaults to \`TaskGantt.Markers.Ui.Line.Stroke\`. */
    onRender: (props: ITaskGanttMarkersUiLineRenderProps) => JSX.Element | null;
}

interface ITaskGanttMarkersUiLineProps {
    color: string;
    /** Solid by default. */
    lineStyle?: MarkerLineStyle;
    components?: Partial<ITaskGanttMarkersUiLineComponents>;
}

/** What a marker's chip is handed. */
interface ITaskGanttMarkersUiChipRenderProps {
    className: string;
    text: string;
    /** What the chip says when pointed at, such as the date. */
    title: string;
    color: string;
    /** Cuts the text off with an ellipsis past this width. */
    maxWidth?: number;
    /** Goes on the element that holds the text, so the layer can measure its full width. */
    measureRef?: any;
}

/** The replaceable pieces of a marker's chip on the scale. */
interface ITaskGanttMarkersUiChipComponents {
    /** Defaults to \`TaskGantt.Markers.Ui.Chip.Label\`. */
    onRender: (props: ITaskGanttMarkersUiChipRenderProps) => JSX.Element | null;
}

interface ITaskGanttMarkersUiChipProps {
    text: string;
    /** What the chip says when pointed at, such as the date. */
    title: string;
    color: string;
    /** Cuts the text off with an ellipsis past this width. */
    maxWidth?: number;
    /** Handed the element whose full width the layer measures. */
    measureRef?: any;
    components?: Partial<ITaskGanttMarkersUiChipComponents>;
}

/** A day the tooltip describes. */
interface ITaskGanttNonWorkingDaysUiTooltipDay {
    id: string;
    description: string;
}

/** What one day's description is handed. */
interface ITaskGanttNonWorkingDaysUiTooltipDescriptionRenderProps {
    /** The day the description belongs to. */
    day: ITaskGanttNonWorkingDaysUiTooltipDay;
}

/** The replaceable pieces of a non-working day's tooltip. */
interface ITaskGanttNonWorkingDaysUiTooltipComponents {
    /** Defaults to \`TaskGantt.NonWorkingDays.Ui.Tooltip.Popup\`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Holds the descriptions, inside the callout. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`TaskGantt.NonWorkingDays.Ui.Tooltip.Description\`. */
    onRenderDescription: (props: ITaskGanttNonWorkingDaysUiTooltipDescriptionRenderProps) => JSX.Element | null;
}

interface ITaskGanttNonWorkingDaysUiTooltipProps {
    /** The element the tooltip is drawn under, such as a scale cell. */
    target: HTMLElement;
    /** The days covering the target, each shown by its description. */
    days: ITaskGanttNonWorkingDaysUiTooltipDay[];
    components?: Partial<ITaskGanttNonWorkingDaysUiTooltipComponents>;
}

interface IGanttDraggingEvents {
    onDragStarted: (taskId: string) => void;
    onDragEnded: () => void;
    /** Another gesture took the pointer, or gave it back. */
    onDraggingDisabledChanged: (isDisabled: boolean) => void;
}

/** Who owns the pointer on the chart, and when a bar is being dragged. */
interface IGanttDragging {
    readonly events: IEventSubscriber<IGanttDraggingEvents>;
    /** Keeps bars still while any caller holds the pointer for another gesture. */
    disableDragging(): () => void;
    isDraggingDisabled(): boolean;
}

interface ITaskGanttTaskDrawingGestureProps {
    chart: any;
    dragging: IGanttDragging;
}

/** What the highlighted row is handed, placed relative to the chart. */
interface ITaskGanttTaskDrawingUiPreviewRowRenderProps {
    className: string;
    top: number;
    height: number;
    children?: React.ReactNode;
}

/** What the span drawn so far is handed, placed relative to the chart. */
interface ITaskGanttTaskDrawingUiPreviewSpanRenderProps {
    className: string;
    left: number;
    width: number;
    height: number;
}

/** What the callout's text is handed. */
interface ITaskGanttTaskDrawingUiPreviewTextRenderProps {
    className: string;
    text: string;
}

/** The replaceable pieces of the preview of a task being drawn. */
interface ITaskGanttTaskDrawingUiPreviewComponents {
    /** Highlights the row the task goes above and holds the span; defaults to \`TaskGantt.TaskDrawing.Ui.Preview.Row\`. */
    onRenderRow: (props: ITaskGanttTaskDrawingUiPreviewRowRenderProps) => JSX.Element | null;
    /** Defaults to \`TaskGantt.TaskDrawing.Ui.Preview.Span\`. */
    onRenderSpan: (props: ITaskGanttTaskDrawingUiPreviewSpanRenderProps) => JSX.Element | null;
    /** Defaults to \`TaskGantt.TaskDrawing.Ui.Preview.Callout\`. */
    onRenderCallout: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** What the callout says; defaults to \`TaskGantt.TaskDrawing.Ui.Preview.Text\`. */
    onRenderText: (props: ITaskGanttTaskDrawingUiPreviewTextRenderProps) => JSX.Element | null;
}

interface ITaskGanttTaskDrawingUiPreviewProps {
    /** The row the task goes above, relative to the chart. */
    row?: {
        top: number;
        height: number;
    };
    /** The span being drawn, relative to the chart. */
    span?: {
        left: number;
        width: number;
        height: number;
    };
    /** What the callout says, such as the dates of the span. */
    text: string;
    /** Where the callout points: the pointer, or the span's end when there is a span. */
    target: IUiPoint;
    components?: Partial<ITaskGanttTaskDrawingUiPreviewComponents>;
}

/** The replaceable pieces of the tooltip's callout. */
interface ITaskGanttTaskTooltipRendererTooltipCalloutComponents {
    /** Defaults to \`TaskGantt.Ui.Tooltip.Callout.Popup\`. */
    onRender: (props: IUiCalloutRenderProps) => JSX.Element | null;
    /** Holds what the tooltip shows, inside the callout. */
    onRenderContainer: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of the task tooltip's header, by the part they belong to. */
interface ITaskGanttTaskTooltipRendererHeaderComponents extends ICardHeaderPartsComponents {
    status?: Partial<IFieldOptionSetComponents>;
}

/** The replaceable pieces of the card body. */
interface ICardBodyComponents {
    /** The body. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of the card footer. */
interface ICardFooterComponents {
    /** The row. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The replaceable pieces of the field list. */
interface IFieldListComponents {
    /** Holds the rows. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** The bar, filled to the progress. */
interface ITaskGanttTaskTooltipRendererProgressBarRenderProps {
    className: string;
    /** From 0 to 100. */
    percent: number;
    /** The fill's colour; the theme's when left out. */
    color?: string;
}

/** The replaceable pieces of the progress bar. */
interface IFieldProgressComponents {
    /** Holds the bar and the text. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Field.Progress.Bar\`. */
    onRenderBar: (props: ITaskGanttTaskTooltipRendererProgressBarRenderProps) => JSX.Element | null;
    onRenderText: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The calendar drawn before the range. */
interface ITaskGanttTaskTooltipRendererRangeIconRenderProps {
    className: string;
}

/** The replaceable pieces of the date range. */
interface IFieldDateRangeComponents {
    /** Holds the icon, the range and the duration. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`Field.DateRange.Icon\`. */
    onRenderIcon: (props: ITaskGanttTaskTooltipRendererRangeIconRenderProps) => JSX.Element | null;
    onRenderRange: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
    /** A badge with the duration, drawn only when there is one. */
    onRenderDuration: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

/** The replaceable pieces of the default tooltip, by the part they belong to. */
interface ITaskGanttTaskTooltipRendererComponents {
    callout?: Partial<ITaskGanttTaskTooltipRendererTooltipCalloutComponents>;
    header?: ITaskGanttTaskTooltipRendererHeaderComponents;
    body?: Partial<ICardBodyComponents>;
    footer?: Partial<ICardFooterComponents>;
    fieldList?: Partial<IFieldListComponents>;
    progress?: Partial<IFieldProgressComponents>;
    dateRange?: Partial<IFieldDateRangeComponents>;
}

interface ITaskGanttTaskTooltipRendererProps {
    components?: ITaskGanttTaskTooltipRendererComponents;
}

interface ITaskGanttTaskTooltipCalloutProps {
    children?: React.ReactNode;
    components?: Partial<ITaskGanttTaskTooltipRendererTooltipCalloutComponents>;
}

interface ITaskGanttTaskTooltipHeaderProps {
    components?: ITaskGanttTaskTooltipRendererHeaderComponents;
}

interface ITaskGanttTaskTooltipFieldListProps {
    children?: React.ReactNode;
    components?: Partial<IFieldListComponents>;
}

interface ITaskGanttTaskTooltipFieldProps {
    columnName: string;
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

interface ITaskGanttTaskTooltipStartDateProps {
    /** Defaults to \`Calendar\`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

interface ITaskGanttTaskTooltipEndDateProps {
    /** Defaults to \`CalendarReply\`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

interface ITaskGanttTaskTooltipDurationProps {
    /** Defaults to \`Clock\`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

interface ITaskGanttTaskTooltipDateRangeProps {
    components?: Partial<IFieldDateRangeComponents>;
}

interface ITaskGanttTaskTooltipProgressProps {
    components?: Partial<IFieldProgressComponents>;
}

interface ICardBodyProps {
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardBodyComponents>;
}

interface ICardFooterProps {
    /** A \`Card.Footer.Start\` and a \`Card.Footer.End\`. */
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardFooterComponents>;
}

/** The replaceable pieces of the footer's start. */
interface ITaskGanttTaskTooltipUiFooterStartComponents {
    /** The footer's start. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface ITaskGanttTaskTooltipUiFooterStartProps {
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ITaskGanttTaskTooltipUiFooterStartComponents>;
}

/** The replaceable pieces of the footer's end. */
interface ITaskGanttTaskTooltipUiFooterEndComponents {
    /** The footer's end. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface ITaskGanttTaskTooltipUiFooterEndProps {
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ITaskGanttTaskTooltipUiFooterEndComponents>;
}

/** The replaceable pieces of the default dependency tooltip, by the part they belong to. */
interface ITaskGanttLinksRendererComponents {
    callout?: Partial<ITaskGanttTaskTooltipRendererTooltipCalloutComponents>;
    header?: ICardHeaderPartsComponents;
    body?: Partial<ICardBodyComponents>;
    footer?: Partial<ICardFooterComponents>;
    fieldList?: Partial<IFieldListComponents>;
    predecessor?: Partial<IFieldValueComponents>;
    successor?: Partial<IFieldValueComponents>;
    dateRange?: Partial<IFieldDateRangeComponents>;
}

interface ITaskGanttLinksRendererProps {
    components?: ITaskGanttLinksRendererComponents;
}

interface ITaskGanttLinksCalloutProps {
    children?: React.ReactNode;
    components?: Partial<ITaskGanttTaskTooltipRendererTooltipCalloutComponents>;
}

interface ITaskGanttLinksHeaderProps {
    components?: ICardHeaderPartsComponents;
}

interface ITaskGanttLinksFieldListProps {
    children?: React.ReactNode;
    components?: Partial<IFieldListComponents>;
}

interface ITaskGanttLinksTaskProps {
    end: 'predecessor' | 'successor';
    iconName: string;
    components?: Partial<IFieldValueComponents>;
}

interface ITaskGanttLinksPredecessorProps {
    /** Defaults to \`Previous\`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

interface ITaskGanttLinksSuccessorProps {
    /** Defaults to \`Next\`. */
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

interface ITaskGanttLinksDateRangeProps {
    components?: Partial<IFieldDateRangeComponents>;
}

interface ITaskGanttUiChartProps {
    chartRef: any;
    /** Merged onto the chart, after its own styles. */
    moduleStyles: any[];
    /** Laid over the chart. */
    children?: React.ReactNode;
    components?: Partial<ITaskGanttChartComponents>;
}

interface ITaskGanttUiOverlayProps {
    components?: Partial<ITaskGanttOverlayComponents>;
}

interface ITaskGanttUiSkeletonProps extends ITaskGanttSkeletonShimmerProps {
    components?: Partial<ITaskGanttSkeletonComponents>;
}

interface ITaskGanttUiZoomSliderProps {
    value: number;
    onChange: (value: number) => void;
    /** Defaults to \`0\`. */
    min?: number;
    /** Defaults to \`100\`. */
    max?: number;
    /** What the slider snaps to and the buttons move by without \`buttonStep\` (default \`1\`). */
    step?: number;
    /** What the buttons move by (default \`step\`). */
    buttonStep?: number;
    disabled?: boolean;
    /** Accessible name of the slider itself. */
    ariaLabel?: string;
    /** Accessible name and tooltip of the button that moves down. */
    zoomOutLabel?: string;
    /** Accessible name and tooltip of the button that moves up. */
    zoomInLabel?: string;
    components?: Partial<ITaskGanttZoomSliderComponents>;
}

interface ITaskGanttUiSplitProps {
    grid: React.ReactNode;
    gantt: React.ReactNode;
    /** The Gantt's share of the width in percent, read once at mount. */
    ganttSize: number;
    onGanttSizeChanged: (size: number) => void;
    components?: Partial<ITaskGanttSplitComponents>;
}

interface ITaskGanttUiTooltipCalloutProps {
    target: IUiPoint;
    children?: React.ReactNode;
    components?: Partial<ITaskGanttTaskTooltipRendererTooltipCalloutComponents>;
}

/** Validation entry surfaced by the form runtime. */
interface IValidation extends IFieldValidationResult {
    /** Field name associated with the validation issue when the issue is field-specific. */
    fieldName?: string;
}

/** Final outcome of a save attempt. */
interface IFormAfterSaveParameters {
    /** Indicates whether the save attempt completed successfully. */
    success: boolean;
}

/** Public event callbacks that React consumers can subscribe to through . */
interface IFormEventProps {
    /** Fires when a field value changes inside the form. */
    onFieldValueChanged: (fieldName: string, newValue: any) => void;
    /** Fires when the aggregated validation summary changes. */
    onValidationSummaryChanged: (validationSummary: IValidation[]) => void;
    /** Fires when the form transitions between clean and dirty state. */
    onDirtyStateChanged: (isDirty: boolean) => void;
    /** Fires when the runtime catches an error during form work such as save operations. */
    onError: (message: string, details?: unknown) => void;
    /** Fires when a save attempt starts. */
    onBeforeSave: () => void;
    /** Fires when a save attempt finishes with its final result. */
    onAfterSave: (parameters: IFormAfterSaveParameters) => void;
}

/** What a form's \`onLoad\` resolves. */
interface IFormLoadResult {
    /** Edited in place and never destroyed, so a grid's record can be passed as is. */
    record: IRecord;
}

/** Props for the React-composed \`Form\` runtime. */
interface IFormProps extends Partial<IFormEventProps> {
    /** Runs on mount and on \`reload()\`; remount with a \`key\` to load another record. */
    onLoad: () => Promise<IFormLoadResult>;
    /** Form layout composed from \`Form.*\` components. */
    children?: React.ReactNode;
    /** Saves the record after each change the user commits; read as the form mounts. */
    enableAutoSave?: boolean;
    /** Fires when the form runtime is ready and the public imperative API can be used. */
    onFormReady?: (api: IFormApi) => void;
}

type TabLikeChild = React.ReactElement<{
    id: string;
    label?: string;
}>;

/** One header in the strip. */
interface IFormTabsItem {
    id: string;
    label: string;
}

/** What the tab strip is handed. */
interface IFormTabsRenderProps {
    tabs: IFormTabsItem[];
    selectedTabId: string;
    /** The selected tab's content. */
    children?: React.ReactNode;
    onSelect: (tabId: string) => void;
}

/** The replaceable pieces of the tabs. */
interface IFormTabsComponents {
    /** The headers and the selected tab's content; defaults to \`Form.Ui.Tabs.Pivot\`. */
    onRender: (props: IFormTabsRenderProps) => JSX.Element | null;
}

interface IFormTabsProps2 {
    expandedTab: string;
    onTabChange: (tabId: string) => void;
    children?: TabLikeChild | TabLikeChild[];
    components?: Partial<IFormTabsComponents>;
}

/** Props for \`Form.Tabs\`. */
interface IFormTabsProps extends IFormTabsProps2 {}

interface IFormTabLayoutBreakpoints {
    'lg': number;
    'md': number;
    'sm': number;
    'xs': number;
}

interface IFormTabProps2 {
    id: string;
    label?: string;
    children?: React.ReactNode;
    layout?: Partial<IFormTabLayoutBreakpoints>;
    style?: React.CSSProperties;
    onColumnsPerRowChanged?: (columnsPerRow: number) => void;
}

/** Props for \`Form.Tab\`. */
interface IFormTabProps extends IFormTabProps2 {}

interface IFormSectionProps2 {
    id?: string;
    showLabel?: boolean;
    showBar?: boolean;
    visible?: boolean;
    layout?: Partial<IFormTabLayoutBreakpoints>;
    labelWidth?: number;
    cellLabelCollapseBreakpoint?: number;
    cellLabelPosition?: "Top" | "Left";
    label?: string;
    children?: React.ReactNode;
}

/** Props for \`Form.Section\`. */
interface IFormSectionProps extends IFormSectionProps2 {}

interface IFormColumnProps2 {
    id?: string;
    dataId?: string;
    colspan?: number;
    children?: React.ReactNode;
    style?: React.CSSProperties;
}

/** Props for \`Form.Column\`. */
interface IFormColumnProps extends IFormColumnProps2 {}

/** Props for \`Form.Field\`. */
interface IFormFieldProps {
    name?: string;
    requiredLevel?: any | null;
    validation?: IFieldValidationResult | null;
    children?: React.ReactNode;
}

interface IFormCellProps2 {
    id?: string;
    label?: string;
    colspan?: number;
    rowspan?: number;
    requiredLevel?: any;
    children?: React.ReactNode;
}

/** Props for \`Form.Cell\`. */
interface IFormCellProps extends IFormCellProps2 {}

/** What a control's validation error is handed. */
interface IControlErrorRenderProps {
    message: string;
}

/** The replaceable pieces of a form control. */
interface IControlComponents {
    /** What the control and its error are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => React.ReactNode;
    /** Defaults to \`Form.Control.Renderer\`. */
    onRenderControl: (props: IControlRenderProps) => React.ReactNode;
    /** The field's validation error below the control; defaults to \`Form.Ui.Control.Error\`. */
    onRenderError: (props: IControlErrorRenderProps) => React.ReactNode;
}

/** Props for \`Form.Control\`. */
interface IFormControlProps {
    id?: string;
    disabled?: boolean;
    components?: Partial<IControlComponents>;
}

/** Where the form's save is. */
type FormSaveState = 'save' | 'saving' | 'saved';

/** What the form's ribbon is handed. */
interface IFormRibbonRenderProps {
    className: string;
    saveState: FormSaveState;
    saveText: string;
    /** Set while the record has unsaved changes. */
    unsavedChangesText?: string;
    onSave: () => void;
}

/** The replaceable pieces of the form's ribbon. */
interface IFormRibbonComponents {
    /** Defaults to \`Form.Ui.Ribbon.CommandBar\`. */
    onRender: (props: IFormRibbonRenderProps) => JSX.Element | null;
}

/** Props for \`Form.Ribbon\`. */
interface IFormRibbonProps {
    onSave?: () => void;
    components?: Partial<IFormRibbonComponents>;
}

/** What the form's notifications are handed. */
interface IFormNotificationsRenderProps {
    /** The messages passed in, then the record's validation messages. */
    messages: INotificationMessage[];
}

/** The replaceable pieces of the form's notifications. */
interface IFormNotificationsComponents {
    /** Defaults to \`NotificationMessageBar\`. */
    onRender: (props: IFormNotificationsRenderProps) => JSX.Element | null;
}

/** Props for \`Form.Notifications\`. */
interface IFormNotificationsProps {
    messages?: INotificationMessage[];
    components?: Partial<IFormNotificationsComponents>;
}

/** What an \`XrmForm\`'s \`onLoad\` resolves. */
interface IXrmFormLoadResult extends IFormLoadResult {
    /** The layout the form is drawn from. */
    formXml: string;
}

/** Payload delivered when \`XrmForm\` becomes ready. */
interface IOnXrmFormReadyParameters {
    /** Public form context surface. */
    formContext: IXrmFormContext;
    /** Base Form imperative API. */
    api: IFormApi;
}

interface IXrmFormComponents {
    control: Partial<IControlComponents>;
    tabs: Partial<IFormTabsComponents>;
    ribbon: Partial<IFormRibbonComponents>;
    notifications: Partial<IFormNotificationsComponents>;
}

/** Props for the React \`XrmForm\` runtime. */
interface IXrmFormProps extends Partial<IFormEventProps> {
    /** Runs on mount and on \`reload()\`; remount with a \`key\` to load another record. */
    onLoad: () => Promise<IXrmFormLoadResult>;
    /** Saves the record after each change the user commits; read as the form mounts. */
    enableAutoSave?: boolean;
    /** Fires when the form context runtime and the base Form API are ready. */
    onFormReady?: (parameters: IOnXrmFormReadyParameters) => void;
    /** Top-level Xrm overridable UI configuration. */
    components?: Partial<IXrmFormComponents>;
}

interface IFormXrmTabFormXmlTabsEvents {
    onExpandedTabChanged: (tabId: string) => void;
    onTabFocusChanged: (tabId: string, focused: boolean) => void;
    onTabVisibilityChanged: (tabId: string, visible: boolean) => void;
}

interface IFormXrmTabFormXmlTabs extends Omit<any, 'tab'> {
    tab: IFormXrmTabFormXmlTab[];
    readonly events: IEventSubscriber<IFormXrmTabFormXmlTabsEvents>;
    getExpandedTab: () => IFormXrmTabFormXmlTab;
    getVisibleTabs: () => IFormXrmTabFormXmlTab[];
    setExpandedTab: (tabId: string) => void;
}

interface IFormXrmTabNotification {
    message: string;
    level: 'ERROR' | 'WARNING' | 'INFO';
}

interface IFormXrmTabFormXmlFormEvents {
    onRenderRequested: () => void;
    onNotificationsChanged: (notifications: IFormXrmTabNotification[]) => void;
}

interface IFormXrmTabFormEvents extends IFormEventProps {
    onReloadRequested: () => void;
    onDestroyed: () => void;
}

/** A save about to happen; a blocker sets \`isBlocked\` to stop it. */
interface IFormXrmTabFormSaveRequest {
    isBlocked: boolean;
}

/** Runs before every save, and may stop it. */
type IFormXrmTabFormSaveBlocker = (request: IFormXrmTabFormSaveRequest) => Promise<void> | void;

interface IFormXrmTabForm {
    readonly events: IEventSubscriber<IFormXrmTabFormEvents>;
    saveOperationPerformed: boolean;
    getRecordReference: () => ComponentFramework.EntityReference;
    getValidationSummary: () => IValidation[];
    getMetadata: () => {
        PrimaryIdAttribute: string;
        PrimaryNameAttribute: string;
    };
    isDirty: () => boolean;
    isValid: () => boolean;
    reload: () => void;
    /** Returns the current data held by the form, including in-progress values */
    getData: () => {
        [key: string]: any;
    };
    save: () => Promise<void>;
    /** Runs \`blocker\` before every save from now on; returns what takes it off again. */
    addSaveBlocker: (blocker: IFormXrmTabFormSaveBlocker) => () => void;
    destroy: () => void;
    getRecord(): IRecord;
    getFields: () => IField[];
    getField: (fieldName: string) => IField;
    /** \`null\` takes the form's own required level off again. */
    setFieldRequiredLevel: (fieldName: string, requiredLevel: any | null) => void;
    /** \`null\` takes the form's own validation off again. */
    setFieldValid: (fieldName: string, validation: IFieldValidationResult | null) => void;
    /** The form's own required level for the field when set, otherwise the record's. */
    getFieldRequiredLevel: (fieldName: string) => any;
    /** The form's own rules for the field first, then the record's. */
    getFieldValidation: (fieldName: string) => IFieldValidationResult;
}

interface IFormXrmTabFormXmlSectionEvents {
    onVisibilityChanged: (visible: boolean) => void;
    onCellVisibilityChanged: (cellId: string, visible: boolean) => void;
    onLabelChanged: (label: string) => void;
}

interface IFormXrmTabFormXmlControlEvents {
    onDisabledChanged: (disabled: boolean) => void;
    onValidationChanged: (validation: IFieldValidationResult | null) => void;
}

interface IFormXrmTabFormXmlControl {
    readonly events: IEventSubscriber<IFormXrmTabFormXmlControlEvents>;
    setDisabled: (disabled: boolean) => void;
    getDisabled: () => boolean;
    getCell: () => IFormXrmTabFormXmlCell;
}

interface IFormXrmTabFormXmlCellEvents {
    onVisibilityChanged: (visible: boolean) => void;
    onLabelChanged: (label: string) => void;
}

interface IFormXrmTabFormXmlCell extends Omit<any, 'events' | 'control'> {
    control?: IFormXrmTabFormXmlControl;
    readonly events: IEventSubscriber<IFormXrmTabFormXmlCellEvents>;
    getLabel: () => string | null;
    getVisible: () => boolean;
    setVisible: (visible: boolean) => void;
    setLabel: (label: string) => void;
}

interface IFormXrmTabFormXmlSection extends Omit<any, 'events' | 'columns'> {
    readonly events: IEventSubscriber<IFormXrmTabFormXmlSectionEvents>;
    getLabel: () => string | null;
    getCells: () => IFormXrmTabFormXmlCell[];
    getControls: () => IFormXrmTabFormXmlControl[];
    getVisibleCells: () => IFormXrmTabFormXmlCell[];
    getVisible: () => boolean;
    setVisible: (visible: boolean) => void;
    setLabel: (label: string) => void;
    getNumberOfColumns: () => number;
    getCellLabelPosition: () => "Top" | "Left";
}

interface IFormXrmTabFormXmlAttributeEvents {
    onValidationChanged: (validation: IFieldValidationResult | null) => void;
    onRequiredLevelChanged: (requiredLevel: any) => void;
}

interface IFormXrmTabFormXmlAttribute {
    readonly events: IEventSubscriber<IFormXrmTabFormXmlAttributeEvents>;
    getField: () => IField;
    getRequiredLevel: () => any | null;
    setRequiredLevel: (requiredLevel: any) => void;
    getValidation: () => IFieldValidationResult | null;
    setValidation: (validation: IFieldValidationResult) => void;
}

interface IFormXrmTabFormXmlModel extends Omit<any, 'tabs' | 'events'> {
    tabs: IFormXrmTabFormXmlTabs;
    readonly events: IEventSubscriber<IFormXrmTabFormXmlFormEvents>;
    getForm: () => IFormXrmTabForm;
    getVisibleTabs: () => IFormXrmTabFormXmlTab[];
    getSections: () => IFormXrmTabFormXmlSection[];
    getCells: () => IFormXrmTabFormXmlCell[];
    getAttribute: (name: string) => IFormXrmTabFormXmlAttribute | null;
    getAttributes: () => IFormXrmTabFormXmlAttribute[];
    getControls: () => IFormXrmTabFormXmlControl[];
    getTabs: () => IFormXrmTabFormXmlTab[];
    getNotifications: () => IFormXrmTabNotification[];
    setNotifications: (notifications: IFormXrmTabNotification[]) => void;
    getLocalizedLabel: (labels?: any) => string | null;
    requestRender: () => void;
}

interface IFormXrmTabFormXmlTabEvents {
    onVisibilityChanged: (visible: boolean) => void;
    onExpandedChanged: (expanded: boolean) => void;
    onSectionVisibilityChanged: (sectionId: string, visible: boolean) => void;
    onLabelChanged: (label: string) => void;
}

interface IFormXrmTabFormXmlColumn {
    getSections: () => IFormXrmTabFormXmlSection[];
    getVisibleSections: () => IFormXrmTabFormXmlSection[];
}

interface IFormXrmTabFormXmlTab extends Omit<any, 'events' | 'columns'> {
    id: string;
    formXmlModel: IFormXrmTabFormXmlModel;
    readonly events: IEventSubscriber<IFormXrmTabFormXmlTabEvents>;
    getLabel: () => string | null;
    setExpanded: () => void;
    getExpanded: () => boolean;
    getVisible: () => boolean;
    setVisible: (visible: boolean) => void;
    setLabel: (label: string) => void;
    getColumns: () => IFormXrmTabFormXmlColumn[];
    getVisibleSections: () => IFormXrmTabFormXmlSection[];
    getSections: () => IFormXrmTabFormXmlSection[];
}

interface IFormXrmSectionProps {
    section: IFormXrmTabFormXmlSection;
}

interface IFormXrmFieldProps {
    children?: React.ReactNode;
    control?: IFormXrmTabFormXmlControl;
    onRenderChildren?: () => React.ReactNode;
}

/** What the pivot's headers are handed. */
interface IFormUiTabsPivotHeadersRenderProps {
    className: string;
    tabs: IFormTabsItem[];
    selectedTabId: string;
    onSelect: (tabId: string) => void;
}

/** The replaceable pieces of the pivot. */
interface IFormUiTabsPivotComponents {
    /** What the headers and the selected tab's content are drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The strip of headers; defaults to \`Form.Ui.Tabs.Pivot.Headers\`. */
    onRenderHeaders: (props: IFormUiTabsPivotHeadersRenderProps) => JSX.Element | null;
    /** What the selected tab's content is drawn in. */
    onRenderContent: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface IFormUiTabsPivotProps extends IFormTabsRenderProps {
    components?: Partial<IFormUiTabsPivotComponents>;
}

interface IFormUiSkeletonProps {
    sectionCount?: number;
    fieldsPerSection?: number;
    showNotifications?: boolean;
    showRibbon?: boolean;
}

/** What \`onLoad\` resolves. */
interface IFormV2LoadResult {
    /** Edited in place and never destroyed, so a grid's record can be passed as is. */
    record: IRecord;
}

/** The modules a form loaded, by name; each module adds its own entry. */
interface IFormModuleMap {}

/** A feature of the form, loaded on every mount before its \`onLoad\`. */
interface IFormModule<TName extends keyof IFormModuleMap = keyof IFormModuleMap> extends IRuntimeModule<IFormModuleMap, TName, IForm> {}

interface IFormV2SkeletonShimmerProps {
    sectionCount?: number;
    fieldsPerSection?: number;
    showNotifications?: boolean;
    showRibbon?: boolean;
}

/** The replaceable pieces of the skeleton. */
interface IFormV2SkeletonComponents {
    /** The placeholder itself; defaults to \`FormV2.Ui.Skeleton.Shimmer\`. */
    onRender: (props: IFormV2SkeletonShimmerProps) => JSX.Element | null;
}

/** Replacements for what the host and the root draw. */
interface IFormV2Components extends Partial<Omit<IRuntimeHostComponents, 'placeholder'>> {
    /** What stands in for the parts while the record loads. */
    skeleton?: Partial<IFormV2SkeletonComponents>;
}

/** Props for \`FormV2\`. */
interface IFormV2Props {
    /** Resolves the record, behind the skeleton; called on every mount. */
    onLoad: (form: IForm) => IFormV2LoadResult | Promise<IFormV2LoadResult>;
    /** The form's modules; read on every mount. */
    modules?: IFormModule[];
    /** Saves the record after each change the user commits. */
    enableAutoSave?: boolean;
    /** Added to the form's box. */
    className?: string;
    /** Replacements for the box, the skeleton and the error. */
    components?: IFormV2Components;
    /** Called with the form of each mount, before its init; subscribe to its events here. */
    onSetup?: (form: IForm) => void;
    /** Called once per mount when every part is drawn, including those on tabs not opened. */
    onReady?: (form: IForm) => void;
    /** The tabs, sections and controls. */
    children?: React.ReactNode;
}

/** One header in the strip. */
interface IFormV2TabsItem {
    name: string;
    label: string;
    /** The tab whose content is shown. */
    active?: boolean;
}

/** What the strip of headers is drawn from. */
interface IFormV2TabsRenderProps {
    tabs: IFormV2TabsItem[];
    /** Fires when the user picks another tab. */
    onChange: (name: string) => void;
    className?: string;
}

/** The replaceable pieces of the tabs. */
interface IFormV2TabsComponents {
    /** The strip of headers; defaults to \`FormV2.Ui.Tabs.Pivot\`. */
    onRender: (props: IFormV2TabsRenderProps) => JSX.Element | null;
}

/** Props for \`FormV2.Tabs\`. */
interface IFormV2TabsAdapterProps {
    /** The tab open at first; the first visible tab when left out. */
    defaultTab?: string;
    /** The \`FormV2.Tab\`s. */
    children?: React.ReactNode;
    /** Replacements for the tabs' slots. */
    components?: Partial<IFormV2TabsComponents>;
}

interface IFormV2UiLayoutBreakpoints {
    'lg': number;
    'md': number;
    'sm': number;
    'xs': number;
}

/** What a tab's box is handed. */
interface IFormV2TabRenderProps {
    className: string;
    /** The grid of columns, worked out from the box's width. */
    style: React.CSSProperties;
    /** The box the columns are measured against. */
    rootRef: React.RefObject<HTMLDivElement>;
    name: string;
    children?: React.ReactNode;
}

/** The replaceable pieces of a tab. */
interface IFormV2TabComponents {
    /** The tab's box, laying its columns out in a grid; defaults to \`FormV2.Ui.Tab.Box\`. */
    onRender: (props: IFormV2TabRenderProps) => JSX.Element | null;
}

/** Props for \`FormV2.Tab\`. */
interface IFormV2TabAdapterProps {
    /** Unique among the form's tabs; \`form.tabs.get(name)\` finds it. */
    name: string;
    /** Initial value; defaults to \`name\`. */
    label?: string;
    /** Initial value; defaults to \`true\`. */
    visible?: boolean;
    /** Columns per row by width; \`lg\` alone derives the rest. */
    layout?: Partial<IFormV2UiLayoutBreakpoints>;
    children?: React.ReactNode;
    /** Replacements for the tab's slots. */
    components?: Partial<IFormV2TabComponents>;
}

/** The replaceable pieces of the card. */
interface ICardComponents {
    /** The card's box. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** Props for \`FormV2.Section\`. */
interface IFormV2SectionAdapterProps {
    /** Unique among the form's sections; \`form.sections.get(name)\` finds it. */
    name: string;
    /** Initial value; \`Section.Title\` shows it. */
    label?: string;
    /** Initial value; defaults to \`true\`. */
    visible?: boolean;
    /** Its \`Header\`, \`Body\` and \`Footer\`. */
    children?: React.ReactNode;
    /** Replacements for the card's slots. */
    components?: Partial<ICardComponents>;
}

/** The replaceable pieces of the card header. */
interface ICardHeaderComponents {
    /** The row. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface ICardHeaderProps {
    /** A \`Card.Header.Start\` and a \`Card.Header.End\`. */
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardHeaderComponents>;
}

/** Props for \`FormV2.Section.Header\`. */
interface IFormV2SectionHeaderProps extends ICardHeaderProps {}

/** Props for \`FormV2.Section.Header.Start\`. */
interface IFormV2SectionHeaderStartProps extends React.ComponentProps<typeof Card.Header.Start> {}

/** Props for \`FormV2.Section.Header.End\`. */
interface IFormV2SectionHeaderEndProps extends React.ComponentProps<typeof Card.Header.End> {}

/** The replaceable pieces of the card title. */
interface ICardTitleComponents {
    /** The title. */
    onRender: (props: React.HTMLAttributes<HTMLSpanElement>) => JSX.Element | null;
}

interface ICardTitleProps {
    children?: React.ReactNode;
    /** Keeps the title on one line, cut off with an ellipsis; it wraps by default. */
    nowrap?: boolean;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardTitleComponents>;
}

/** Props for \`FormV2.Section.Title\`. */
interface IFormV2SectionTitleProps extends Omit<ICardTitleProps, 'children'> {}

/** What a section's body is handed. */
interface IFormV2SectionBodyRenderProps {
    className: string;
    /** The grid of cells, worked out from the box's width. */
    style: React.CSSProperties;
    /** The box the cells are measured against. */
    rootRef: React.RefObject<HTMLDivElement>;
    children?: React.ReactNode;
}

/** The replaceable pieces of a section's body. */
interface IFormV2SectionBodyComponents {
    /** The card's body, laid out as the grid of cells; defaults to \`FormV2.Ui.Section.Body.Box\`. */
    onRender: (props: IFormV2SectionBodyRenderProps) => JSX.Element | null;
}

interface IFormV2SectionBodyProps2 {
    /** Cells per row by width; \`lg\` alone derives the rest. */
    layout?: Partial<IFormV2UiLayoutBreakpoints>;
    labelWidth?: number;
    /** Below this width a cell's label moves above its control. */
    cellLabelCollapseBreakpoint?: number;
    cellLabelPosition?: "Top" | "Left";
    /** The cells. */
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IFormV2SectionBodyComponents>;
}

/** Props for \`FormV2.Section.Body\`. */
interface IFormV2SectionBodyProps extends IFormV2SectionBodyProps2 {}

/** Props for \`FormV2.Section.Footer\`. */
interface IFormV2SectionFooterProps extends ICardFooterProps {}

/** Props for \`FormV2.Section.Footer.Start\`. */
interface IFormV2SectionFooterStartProps extends React.ComponentProps<typeof Card.Footer.Start> {}

/** Props for \`FormV2.Section.Footer.End\`. */
interface IFormV2SectionFooterEndProps extends React.ComponentProps<typeof Card.Footer.End> {}

/** The replaceable pieces of a column. */
interface IFormV2ColumnComponents {
    /** The column's box, stacking its sections. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface IFormV2ColumnProps2 {
    /** How many of the tab's columns it spans. */
    colspan?: number;
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IFormV2ColumnComponents>;
}

/** Props for \`FormV2.Column\`. */
interface IFormV2ColumnProps extends IFormV2ColumnProps2 {}

/** What a cell's error is handed. */
interface IFormV2ControlCellErrorRenderProps {
    message: string;
}

/** What the label's text is handed. */
interface IFormV2ControlLabelTextRenderProps {
    className: string;
    text: string;
}

/** How much a cell's field asks to be filled in. */
type IFormV2ControlCellRequiredLevel = 'none' | 'required' | 'recommended';

/** What the required mark is handed. */
interface IFormV2ControlRequiredMarkRenderProps {
    className: string;
    requiredLevel: Exclude<IFormV2ControlCellRequiredLevel, 'none'>;
}

/** What the lock is handed. */
interface IFormV2ControlLabelLockRenderProps {
    className: string;
}

/** The replaceable pieces of a cell's label. */
interface IFormV2ControlCellLabelComponents {
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** Defaults to \`FormV2.Ui.Cell.Label.Text\`. */
    onRenderText: (props: IFormV2ControlLabelTextRenderProps) => JSX.Element | null;
    /** Defaults to \`FormV2.Ui.Cell.Label.RequiredMark\`. */
    onRenderRequiredMark: (props: IFormV2ControlRequiredMarkRenderProps) => JSX.Element | null;
    /** Shown while the field cannot be changed; defaults to \`FormV2.Ui.Cell.Label.Lock\`. */
    onRenderLock: (props: IFormV2ControlLabelLockRenderProps) => JSX.Element | null;
}

/** The replaceable pieces of a cell. */
interface IFormV2ControlCellComponents {
    /** The cell's box, holding its label and control. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement> & {
        'data-id'?: string;
    }) => JSX.Element | null;
    /** The control with its error below. */
    onRenderControl: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The error below the control; defaults to \`FormV2.Ui.Cell.Error\`. */
    onRenderError: (props: IFormV2ControlCellErrorRenderProps) => JSX.Element | null;
    /** The label with its required mark and lock. */
    label?: Partial<IFormV2ControlCellLabelComponents>;
}

/** Props for \`FormV2.Control\`. */
interface IFormV2ControlAdapterProps {
    /** The column the control edits. */
    field: string;
    /** Unique among the form's controls; \`form.controls.get(name)\` finds it. Defaults to \`field\`. */
    name?: string;
    /** Initial value; defaults to the field's display name. */
    label?: string;
    /** Initial value; defaults to \`true\`. */
    visible?: boolean;
    /** Initial value; defaults to \`false\`. */
    disabled?: boolean;
    /** How many of the section's columns it spans. */
    colspan?: number;
    rowspan?: number;
    /** Replacements for the cell's slots. */
    components?: Partial<IFormV2ControlCellComponents>;
}

interface IFormV2UiTabsProps {
    /** The headers in the strip. */
    tabs: IFormV2TabsItem[];
    /** Fires when the user picks another tab. */
    onChange: (name: string) => void;
    /** Replacements for its slots. */
    components?: Partial<IFormV2TabsComponents>;
}

interface IFormV2UiTabProps {
    name: string;
    /** Columns per row by width; \`lg\` alone derives the rest. */
    layout?: Partial<IFormV2UiLayoutBreakpoints>;
    /** Hides the tab with CSS; what is inside stays mounted. */
    hidden?: boolean;
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IFormV2TabComponents>;
}

interface IFormV2UiSectionProps {
    /** Hides the section with CSS; what is inside stays mounted. */
    hidden?: boolean;
    /** Its header, body and footer. */
    children?: React.ReactNode;
    /** Replacements for the card's slots. */
    components?: Partial<ICardComponents>;
}

interface IFormV2UiCellProps {
    name?: string;
    label?: string;
    colspan?: number;
    rowspan?: number;
    requiredLevel?: any;
    /** Shows the lock beside the label. */
    disabled?: boolean;
    /** Hides the cell with CSS; what is inside stays mounted. */
    hidden?: boolean;
    /** Shown below the control. */
    errorMessage?: string;
    children?: React.ReactNode;
    /** Replacements for its slots. */
    components?: Partial<IFormV2ControlCellComponents>;
}

interface IFormV2UiCellLabelProps {
    text?: string;
    requiredLevel: IFormV2ControlCellRequiredLevel;
    /** Shows the lock. */
    locked: boolean;
    /** Whether the label sits above the control rather than beside it. */
    isTop: boolean;
    /** Sizes the label against the section. */
    className?: string;
    components?: Partial<IFormV2ControlCellLabelComponents>;
}

/** Props for the placeholder shown while the form loads. */
interface IFormV2UiSkeletonProps extends IFormV2SkeletonShimmerProps {
    /** Replacements for its slots. */
    components?: Partial<IFormV2SkeletonComponents>;
}

/** The replaceable pieces of the popup's header, by the part they belong to. */
interface IMapPopupHeaderComponents extends ICardHeaderPartsComponents {
    status?: Partial<IFieldOptionSetComponents>;
}

/** The replaceable pieces of the default popup, by the part they belong to. */
interface IMapPopupRendererComponents {
    header?: IMapPopupHeaderComponents;
    body?: Partial<ICardBodyComponents>;
    fieldList?: Partial<IFieldListComponents>;
    /** Every column's field. */
    field?: Partial<IFieldValueComponents>;
}

/** What a pin's whole popup content is handed. */
interface IMapPopupRenderProps {
    /** The record behind the pin. */
    record: IRecord;
}

/** A pin's popup content: the whole of it, or the default's parts. */
interface IMapPopupComponents extends IMapPopupRendererComponents {
    /** The whole content, composed from \`Map.Popup\`'s parts; the other keys go unused with it. */
    onRender?: (props: IMapPopupRenderProps) => JSX.Element | null;
}

/** Props for \`Map.Popup\`. */
interface IMapPopupProps {
    components?: IMapPopupComponents;
}

/** Props for \`Map.Popup.Renderer\`. */
interface IMapPopupRendererProps {
    components?: IMapPopupRendererComponents;
}

/** Props for \`Map.Popup.Header\`. */
interface IMapPopupHeaderProps {
    /** An option set column shown beside the name as a tag in its option's colour. */
    statusColumnName?: string;
    components?: IMapPopupHeaderComponents;
}

/** Props for \`Map.Popup.FieldList\`. */
interface IMapPopupFieldListProps {
    children?: React.ReactNode;
    components?: Partial<IFieldListComponents>;
}

/** Props for \`Map.Popup.Field\`. */
interface IMapPopupFieldProps {
    columnName: string;
    iconName?: string;
    components?: Partial<IFieldValueComponents>;
}

/** Props for \`Map.Markers\`. */
interface IMapMarkersProps {
    /** One pin, drawn once per record; it reads its record with \`useMapRecord()\`. */
    children: React.ReactNode;
}

interface IMapGoogleMapsMarkersMarkerPinProps {
    /** The fill; the theme's primary colour when left out. */
    color?: string;
    className?: string;
    /** Drawn in its centre, such as the white dot. */
    children?: React.ReactNode;
}

/** The replaceable pieces of a pin. */
interface IMapGoogleMapsMarkersMarkerComponents2 {
    /** The box the map library anchors at its bottom centre. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
    /** The teardrop, given a \`color\` to change its fill; defaults to \`Map.Ui.Marker.Pin\`. */
    onRenderPin: (props: IMapGoogleMapsMarkersMarkerPinProps) => JSX.Element | null;
    /** The white centre of the teardrop. */
    onRenderDot: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

/** What the popup is handed. */
interface IMapGoogleMapsMarkersPopupRenderProps {
    className: string;
    /** The marker it opens over. */
    anchor?: any | null;
    children?: React.ReactNode;
    /** Called when Google closes it, such as on Escape. */
    onClose?: () => void;
}

/** The replaceable pieces of the popup. */
interface IMapGoogleMapsMarkersPopupComponents {
    /** Defaults to \`Map.GoogleMaps.Ui.Popup.Window\`. */
    onRender: (props: IMapGoogleMapsMarkersPopupRenderProps) => JSX.Element | null;
}

/** The popup a pin opens. */
interface IMapGoogleMapsMarkersMarkerPopupComponents extends IMapPopupComponents {
    /** Google's info window around the content. */
    container?: Partial<IMapGoogleMapsMarkersPopupComponents>;
}

/** Replacements for a pin's and its popup's slots, by the part they belong to. */
interface IMapGoogleMapsMarkersMarkerComponents {
    /** The Fluent pin, \`Map.Ui.Marker\`. */
    pin?: Partial<IMapGoogleMapsMarkersMarkerComponents2>;
    popup?: IMapGoogleMapsMarkersMarkerPopupComponents;
}

/** Replacements for a pin's slots and its popup's. */
interface IMapGoogleMapsMarkersComponents {
    marker?: IMapGoogleMapsMarkersMarkerComponents;
}

interface IMapGoogleMapsMarkersProps {
    components?: IMapGoogleMapsMarkersComponents;
}

/** What the Google map is handed. */
interface IMapGoogleMapsUiMapGoogleMapRenderProps {
    className: string;
    /** Where the view starts. */
    center: IMapPoint;
    zoom: number;
    /** The Map ID from Google Cloud's Map management. */
    mapId: string;
    colorScheme: 'light' | 'dark';
    /** Drawn inside the map, where its hooks work. */
    children?: React.ReactNode;
}

/** The replaceable pieces of the Google map. */
interface IMapGoogleMapsUiMapGoogleMapComponents {
    /** Defaults to \`Map.GoogleMaps.Ui.Map.Container\`. */
    onRender: (props: IMapGoogleMapsUiMapGoogleMapRenderProps) => JSX.Element | null;
}

/** Props for the Google map, as plain UI; it renders inside an \`APIProvider\`. */
interface IMapGoogleMapsUiMapGoogleMapProps {
    /** Where the view starts. */
    defaultCenter: IMapPoint;
    defaultZoom: number;
    /** The Map ID from Google Cloud's Map management; Advanced MarkersNamespace need one. */
    mapId: string;
    /** Drawn inside the Google map, where its hooks work. */
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IMapGoogleMapsUiMapGoogleMapComponents>;
}

interface IMapGoogleMapsUiPopupProps {
    /** The marker it opens over. */
    anchor?: any | null;
    /** What the popup shows, such as \`Map.Popup\`'s parts. */
    children?: React.ReactNode;
    /** Called when Google closes it, such as on Escape. */
    onClose?: () => void;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IMapGoogleMapsMarkersPopupComponents>;
}

/** What the popup is handed. */
interface IMapLeafletMarkersPopupRenderProps {
    className: string;
    children?: React.ReactNode;
}

/** The replaceable pieces of the popup. */
interface IMapLeafletMarkersPopupComponents {
    /** Defaults to \`Map.Leaflet.Ui.Popup.Window\`. */
    onRender: (props: IMapLeafletMarkersPopupRenderProps) => JSX.Element | null;
}

/** The popup a pin opens. */
interface IMapLeafletMarkersMarkerPopupComponents extends IMapPopupComponents {
    /** Leaflet's popup around the content. */
    container?: Partial<IMapLeafletMarkersPopupComponents>;
}

/** Replacements for a pin's and its popup's slots, by the part they belong to. */
interface IMapLeafletMarkersMarkerComponents {
    /** The Fluent pin, \`Map.Ui.Marker\`. */
    pin?: Partial<IMapGoogleMapsMarkersMarkerComponents2>;
    popup?: IMapLeafletMarkersMarkerPopupComponents;
}

/** Replacements for a pin's slots and its popup's. */
interface IMapLeafletMarkersComponents {
    marker?: IMapLeafletMarkersMarkerComponents;
}

interface IMapLeafletMarkersProps {
    components?: IMapLeafletMarkersComponents;
}

/** What the Leaflet map is handed. */
interface IMapLeafletUiMapLeafletMapRenderProps {
    className: string;
    /** Where the view starts. */
    center: IMapPoint;
    zoom: number;
    /** The tiles and what is drawn inside the map, where its hooks work. */
    children?: React.ReactNode;
}

/** What the tiles are handed. */
interface IMapLeafletUiMapTileLayerRenderProps {
    url: string;
    attribution: string;
}

/** The replaceable pieces of the Leaflet map. */
interface IMapLeafletUiMapLeafletMapComponents {
    /** Defaults to \`Map.Leaflet.Ui.Map.Container\`. */
    onRender: (props: IMapLeafletUiMapLeafletMapRenderProps) => JSX.Element | null;
    /** The tiles under the pins; defaults to \`Map.Leaflet.Ui.Map.TileLayer\`. */
    onRenderTileLayer: (props: IMapLeafletUiMapTileLayerRenderProps) => JSX.Element | null;
}

/** Props for the Leaflet map, as plain UI. */
interface IMapLeafletUiMapLeafletMapProps {
    tileUrl: string;
    attribution: string;
    /** Where the view starts. */
    defaultCenter: IMapPoint;
    defaultZoom: number;
    /** Drawn inside the Leaflet map, where its hooks work. */
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IMapLeafletUiMapLeafletMapComponents>;
}

interface IMapLeafletUiPopupProps {
    /** What the popup shows, such as \`Map.Popup\`'s parts. */
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IMapLeafletMarkersPopupComponents>;
}

/** The replaceable pieces of the map's box. */
interface IMapUiContainerComponents {
    /** The box the adapter draws in. */
    onRender: (props: {
        className?: string;
        children: React.ReactNode;
    }) => JSX.Element | null;
}

interface IMapUiContainerProps {
    /** A length; left out, it fills its parent. */
    height?: string;
    className?: string;
    children?: React.ReactNode;
    components?: Partial<IMapUiContainerComponents>;
}

interface IMapUiMarkerProps {
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<IMapGoogleMapsMarkersMarkerComponents2>;
}

/** What the placeholder is shaped like; fits \`DatasetControl\`'s \`components.skeleton.onRender\`. */
interface IMapUiSkeletonProps {
    /** Container height. Left unset, the map placeholder is 400px tall. */
    height?: string;
    /** The ribbon above the map. */
    showHeader?: boolean;
}

/** What the host runs: a runtime that owns a lifecycle. */
interface IHostedRuntime extends IRuntime {
    /** This mount's lifecycle, which the host drives. */
    readonly lifecycle: any;
    /** Where the controls inside this runtime keep their state. */
    getStateStore?(): IStateStore;
}

interface IRuntimeHostProps<TRuntime extends IHostedRuntime> {
    /** Creates the runtime of one mount; called again on every remount. */
    createRuntime: () => TRuntime;
    /** Called with each new runtime, before its init; subscribe to its events here. */
    onSetup?: (runtime: TRuntime) => void;
    /** Called once per mount when everything the control draws is ready. */
    onReady?: (runtime: TRuntime) => void;
    /** Rendered once the runtime is ready; reads it with \`useRuntime()\`. */
    children?: React.ReactNode;
    /** Put on the box the host draws everything in. */
    className?: string;
    /** Replacements for what the host draws itself. */
    components?: Partial<IRuntimeHostComponents>;
}

interface IRuntimeHostLoadingOverlayProps {
    components?: Partial<ILoadingOverlayComponents>;
}

interface IRuntimeHostExecuteErrorDialogProps {
    /** Oldest first. */
    failures: IRuntimeExecuteFailure[];
    onDismiss: (failure: IRuntimeExecuteFailure) => void;
}

interface IRuntimeHostExecuteErrorComponents2 {
    /** How the failures of \`execute\` are shown; defaults to \`RuntimeHost.Ui.ErrorDialog\`. */
    onRender: (props: IRuntimeHostExecuteErrorDialogProps) => JSX.Element | null;
}

interface IRuntimeHostExecuteErrorProps {
    components?: Partial<IRuntimeHostExecuteErrorComponents2>;
}

/** The replaceable pieces of the runtime's box. */
interface IRuntimeHostUiContainerComponents2 {
    /** The box the runtime is drawn in. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface IRuntimeHostUiContainerProps {
    children?: React.ReactNode;
    className?: string;
    components?: Partial<IRuntimeHostUiContainerComponents2>;
}

interface ICardProps {
    /** A \`Card.Header\`, a \`Card.Body\` and a \`Card.Footer\`, in any combination. */
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardComponents>;
}

/** The replaceable pieces of the header's start. */
interface ICardHeaderStartComponents {
    /** The header's start. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface ICardHeaderStartProps {
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardHeaderStartComponents>;
}

/** The replaceable pieces of the header's end. */
interface ICardHeaderEndComponents {
    /** The header's end. */
    onRender: (props: React.HTMLAttributes<HTMLDivElement>) => JSX.Element | null;
}

interface ICardHeaderEndProps {
    children?: React.ReactNode;
    className?: string;
    /** Replacements for its slots. */
    components?: Partial<ICardHeaderEndComponents>;
}

interface IErrorMessageBarProps {
    /** The error, cut to one line on the bar and shown whole in a tooltip. */
    title: string;
    /** Shown by the *Details* command. */
    details?: string;
    /** Adds a *Details* command when there are details, such as \`useOpenErrorDialog()\`. */
    onOpenDetails?: (error: {
        title: string;
        details: string;
    }) => void;
    /** Adds a *Try again* command that calls this. */
    onRetry?: () => void;
    /** Replacements for the bar, its title and its commands. */
    components?: Partial<IErrorMessageBarComponents>;
}

/** The error, cut to one line and shown whole on hover. */
interface IErrorMessageBarTitleRenderProps2 {
    className: string;
    text: string;
}

/** What can be done about the error. */
interface IErrorMessageBarCommandsRenderProps2 {
    className: string;
    commands: IUiCommand[];
}

interface IFieldListProps {
    children?: React.ReactNode;
    components?: Partial<IFieldListComponents>;
}

interface IFieldValueProps {
    label: string;
    iconName?: string;
    /** The field's value. */
    children?: React.ReactNode;
    components?: Partial<IFieldValueComponents>;
}

/** The field's icon. */
interface IFieldValueIconRenderProps {
    className: string;
    iconName: string;
}

interface IFieldOptionSetProps {
    label?: string;
    /** The colour it is drawn in. Without one it is drawn in the colour of whatever holds it. */
    color?: string;
    /** Placement from what holds it, over the tag's own. */
    className?: string;
    components?: Partial<IFieldOptionSetComponents>;
}

interface IFieldDateRangeProps {
    /** Such as \`3 Feb – 18 Feb 2026\`, or a single date. */
    range: string;
    duration?: string;
    components?: Partial<IFieldDateRangeComponents>;
}

interface IFieldProgressProps {
    /** From 0 to 100. */
    percent: number;
    /** Such as \`40%\`. */
    text: string;
    /** The fill's colour, the theme's by default. */
    color?: string;
    components?: Partial<IFieldProgressComponents>;
}

/** The card's title. */
interface INotificationCardTitleRenderProps2 {
    className: string;
    text: string;
    /** Whether a message follows, so the title leads it. */
    hasMessage: boolean;
}

/** The card's message. */
interface INotificationCardMessageRenderProps2 {
    text: string;
}

/** One of what can be done about the notification. */
interface INotificationCardActionRenderProps2 {
    className?: string;
    text: string;
    iconName?: string;
    /** The first of up to two actions. */
    isPrimary: boolean;
    /** LinksNamespace once there are more than two actions. */
    appearance: 'button' | 'link';
    onExecute: () => void;
}

/** What holds a group's bar and its unfolded list. */
interface INotificationMessageBarGroupRenderProps2 {
    className: string;
    /** What the unfolded list is drawn under. */
    rootRef: React.RefObject<HTMLDivElement>;
    children: React.ReactNode;
    /** Folds or unfolds the group; a click anywhere on its bar calls it. */
    onToggle: () => void;
}

/** A message's text. */
interface INotificationMessageBarMessageRenderProps2 {
    /** The message, as HTML. */
    html: string;
}

/** The chevron of a group; a click anywhere on the group toggles it. */
interface INotificationMessageBarToggleButtonRenderProps {
    className: string;
    isUnfolded: boolean;
}

/** Everything a cell is drawn from. */
interface IGridCellNamespace {
    /** The grid's cell; wrap it in \`Field\` to bind it to a record's column. */
    Renderer: (props: IGridCellRendererProps) => JSX.Element;
    /** A cell with nothing drawn in it, for a column that holds no value. */
    EmptyRenderer: (props: IGridCellEmptyRendererProps) => JSX.Element;
    /** The cell of a record's column: bound to the field, and drawing what that field holds. */
    FieldRenderer: (props: IGridCellFieldRendererProps) => JSX.Element;
    /** The element a cell is drawn in: everything inside it belongs to one cell. */
    Root: (props: IGridCellRootProps) => JSX.Element;
    /** What stands in for the content it wraps while the cell waits. */
    Loading: (props: IGridCellLoadingProps) => JSX.Element;
    /** What the cell says when the record refuses the value. */
    FieldError: (props: IGridCellFieldErrorProps) => JSX.Element;
    /** What says the cell is locked for its record; nothing without the editing module. */
    LockIcon: (props: IGridCellLockIconProps) => JSX.Element | null;
    /** The room the value is drawn in; whatever is inside it keeps the cell's layout. */
    Control: (props: IGridCellControlProps) => JSX.Element;
    /** Decides what the column draws for the cell's value, and draws it. */
    ColumnControl: (props: IGridCellColumnControlProps) => JSX.Element;
    /** What the cell offers to do. */
    Commands: (props: IGridCellCommandsProps) => JSX.Element | null;
    /** What binds everything drawn inside it to one record's column. */
    Field: (props: IGridCellFieldProps) => JSX.Element;
    /** A root of its own so its handlers answer a key before the grid does. */
    NestedRoot: (props: IGridCellNestedRootProps) => JSX.Element;
    /** What draws a column that named a control of its own. */
    LegacyNestedControl: (props: IGridCellLegacyNestedControlProps) => JSX.Element;
}

/** Everything a column header is drawn from. */
interface IGridColumnHeaderNamespace {
    /** A column's header, with what the grid's own parts add to it: \`colDef.headerComponent\`. */
    Renderer: (props: IGridColumnHeaderRendererProps) => JSX.Element;
    /** The element a header is drawn in: everything inside it belongs to one column. */
    Root: (props: IGridColumnHeaderRootProps) => JSX.Element;
    /** What the header opens its menu with, around the name and the adornments. */
    Button: (props: IGridColumnHeaderButtonProps) => JSX.Element;
    /** What the modules draw before what names the column. */
    Prefix: (props: IGridColumnHeaderPrefixProps) => JSX.Element;
    /** What the header says the column is, drawn in. */
    Content: (props: IGridColumnHeaderContentProps) => JSX.Element;
    /** What the column is called. */
    Label: (props: IGridColumnHeaderLabelProps) => JSX.Element;
    /** What says the column asks for a value. */
    RequiredMarker: (props: IGridColumnHeaderRequiredMarkerProps) => JSX.Element;
    /** What is drawn after the name, the lock icon included. */
    Suffix: (props: IGridColumnHeaderSuffixProps) => JSX.Element;
    /** What the header opens over the grid. */
    Menu: (props: IGridColumnHeaderMenuProps) => JSX.Element;
}

/** What the grid draws over its rows. */
interface IGridOverlayNamespace {
    /** What the grid shows while it has no rows, its parts set through \`components.overlays.emptyState\`. */
    EmptyState: () => JSX.Element;
}

/** What the grid draws across a whole row. */
interface IGridRowNamespace {
    /** What a row shows while its records load, its parts set through \`components.rows.loading\`. */
    Loading: (props: IGridRowLoadingProps) => JSX.Element;
    /** A row standing in for records that failed, its parts set through \`components.rows.error\`. */
    Error: (props: IGridRowErrorProps) => JSX.Element;
}

/** What a total reads as, with the pieces its slots draw. */
interface IGridAggregationUiTotalValueParts {
    /** What the total is of. */
    Label: (props: IGridAggregationTotalCellTotalValueTextRenderProps) => JSX.Element;
    /** The total, formatted. */
    Value: (props: IGridAggregationTotalCellTotalValueTextRenderProps) => JSX.Element;
}

/** The aggregation module's parts as plain UI, with no grid behind them. */
interface IGridAggregationUi {
    /** What a total reads as, with the pieces its slots draw. */
    TotalValue: ((props: IGridAggregationUiTotalValueProps) => JSX.Element | null) & IGridAggregationUiTotalValueParts;
}

/** The totals of the aggregation module. */
interface IGridAggregationNamespace {
    /** What a column that totals something draws in a group's row: what that group adds up to. */
    AggregateCell: (props: IGridAggregationAggregateCellProps) => JSX.Element;
    /** What a column that totals something draws in the row pinned under the rest. */
    TotalCell: (props: IGridAggregationTotalCellProps) => JSX.Element;
    /** What the cell's column adds up to, and what that total is called. */
    TotalValue: (props: IGridAggregationTotalValueProps) => JSX.Element;
    /** The aggregation module's parts as plain UI, with no grid behind them. */
    Ui: IGridAggregationUi;
}

/** The cells the editing module draws its columns with. */
interface IGridEditingCellNamespace {
    /** The cell while it is being edited: \`colDef.cellEditor\`. */
    Editor: (props: IGridEditingCellEditorProps) => JSX.Element;
    /** The cell of a record's column while it is being edited. */
    FieldEditor: (props: IGridEditingCellFieldEditorProps) => JSX.Element;
}

/** What says the record is saving or how its save went, with the pieces its slots draw. */
interface IGridEditingUiRecordSaveIndicatorParts {
    /** The box the error callout points at. */
    Box: (props: IGridEditingRecordSaveIndicatorRenderProps) => JSX.Element;
    /** The spinner, or the icon button that opens the errors. */
    Status: (props: IGridEditingRecordSaveIndicatorStatusRenderProps) => JSX.Element;
}

/** The icon and the title. */
interface IGridEditingUiRecordSaveErrorCalloutHeaderParts {
    /** The error icon. */
    Icon: (props: IGridEditingRecordSaveIndicatorHeaderIconRenderProps) => JSX.Element;
    /** The title. */
    Title: (props: IGridEditingRecordSaveIndicatorHeaderTitleRenderProps) => JSX.Element;
}

/** One reason the record refused to save. */
interface IGridEditingUiRecordSaveErrorCalloutErrorParts {
    /** The field's name. */
    FieldName: (props: IGridEditingRecordSaveIndicatorCalloutErrorTextRenderProps) => JSX.Element;
    /** The message. */
    Message: (props: IGridEditingRecordSaveIndicatorCalloutErrorTextRenderProps) => JSX.Element;
}

/** The dismiss button, with the \`DismissButton\` its slot draws. */
interface IGridEditingUiRecordSaveErrorCalloutFooterParts {
    DismissButton: (props: IGridEditingRecordSaveIndicatorDismissButtonRenderProps) => JSX.Element;
}

/** What a row says when its record refused to save, with the pieces its slots draw. */
interface IGridEditingUiRecordSaveErrorCalloutParts {
    /** The callout pointed at the indicator. */
    Popup: (props: IUiCalloutRenderProps) => JSX.Element;
    /** The icon and the title. */
    Header: ((props: IGridEditingUiRecordSaveErrorCalloutHeaderProps) => JSX.Element | null) & IGridEditingUiRecordSaveErrorCalloutHeaderParts;
    /** One reason the record refused to save. */
    Error: ((props: IGridEditingUiRecordSaveErrorCalloutErrorProps) => JSX.Element | null) & IGridEditingUiRecordSaveErrorCalloutErrorParts;
    /** The dismiss button, with the \`DismissButton\` its slot draws. */
    Footer: ((props: IGridEditingUiRecordSaveErrorCalloutFooterProps) => JSX.Element | null) & IGridEditingUiRecordSaveErrorCalloutFooterParts;
}

/** What draws a record's save status, and nothing that knows which record. */
interface IGridEditingUiRecordSaveNamespace {
    /** What says the record is saving or how its save went, with the pieces its slots draw. */
    Indicator: ((props: IGridEditingUiRecordSaveIndicatorProps) => JSX.Element | null) & IGridEditingUiRecordSaveIndicatorParts;
    /** What a row says when its record refused to save, with the pieces its slots draw. */
    ErrorCallout: ((props: IGridEditingUiRecordSaveIndicatorErrorCalloutProps) => JSX.Element | null) & IGridEditingUiRecordSaveErrorCalloutParts;
}

/** The editing module's parts as plain UI, with no grid behind them. */
interface IGridEditingUi {
    /** What draws a record's save status, and nothing that knows which record. */
    RecordSave: IGridEditingUiRecordSaveNamespace;
}

/** The cells and save status of the editing module. */
interface IGridEditingNamespace {
    /** The cells the editing module draws its columns with. */
    Cell: IGridEditingCellNamespace;
    /** The lock drawn for a record locked as a whole, or nothing. */
    RecordLockIcon: (props: IGridEditingRecordLockIconProps) => JSX.Element | null;
    /** The cell a row says in that its record is locked as a whole. */
    RecordLockIndicatorCell: (props: IGridEditingRecordLockIndicatorCellProps) => JSX.Element;
    /** What happened to the cell's record the last time the grid saved it. */
    RecordSaveIndicator: (props: IGridEditingRecordSaveIndicatorProps) => JSX.Element;
    /** The cell a row reports its save in, on a grid with no checkbox column. */
    RecordSaveIndicatorCell: (props: IGridEditingRecordSaveIndicatorCellProps) => JSX.Element;
    /** The row's checkbox, or the status of its last save. */
    RecordSaveSelectionCell: (props: IGridEditingRecordSaveSelectionCellProps) => JSX.Element;
    /** The editing module's parts as plain UI, with no grid behind them. */
    Ui: IGridEditingUi;
}

/** The title and the close button. */
interface IGridFilteringUiCalloutHeaderParts {
    /** The title. */
    Title: (props: IGridFilteringCalloutHeaderTitleRenderProps) => JSX.Element;
    /** The close button. */
    CloseButton: (props: IGridFilteringCalloutCloseButtonRenderProps) => JSX.Element;
}

/** The callout a column's filter is set in, with the pieces its slots draw. */
interface IGridFilteringUiCalloutParts {
    /** The callout pointed at the column's header. */
    Popup: (props: IUiCalloutRenderProps) => JSX.Element;
    /** The title and the close button. */
    Header: ((props: IGridFilteringUiCalloutHeaderProps) => JSX.Element | null) & IGridFilteringUiCalloutHeaderParts;
}

/** The filtering module's parts as plain UI, with no grid behind them. */
interface IGridFilteringUi {
    /** The callout a column's filter is set in, with the pieces its slots draw. */
    Callout: ((props: IGridFilteringUiCalloutProps) => JSX.Element | null) & IGridFilteringUiCalloutParts;
    /** The icon a filtered column shows in its header. */
    Icon: () => JSX.Element;
}

/** The filter callout of the filtering module. */
interface IGridFilteringNamespace {
    /** The callout a column's filter is set in, wired to the provider it filters. */
    Callout: (props: IGridFilteringCalloutProps) => JSX.Element;
    /** Shows the filter callout for whichever column this module says has one open. */
    CalloutHost: () => JSX.Element | null;
    /** The condition editor of one column, bound to the provider's filtering. */
    DatasetColumnFiltering: (props: IDatasetColumnFiltering) => JSX.Element;
    /** The filtering module's parts as plain UI, with no grid behind them. */
    Ui: IGridFilteringUi;
}

/** What opens and closes the groups a level at a time, with the \`Button\` its slot draws. */
interface IGridGroupingUiExpandCollapseParts {
    Button: (props: IGridGroupingExpansionHeaderCollapseButtonRenderProps) => JSX.Element;
}

/** What opens and closes one group, with the \`Button\` its slot draws. */
interface IGridGroupingUiToggleParts {
    Button: (props: IGridGroupingCellToggleButtonRenderProps) => JSX.Element;
}

/** How many records a group holds, with the \`Text\` its slot draws. */
interface IGridGroupingUiCountParts {
    Text: (props: IGridGroupingCellCountRenderProps) => JSX.Element;
}

/** The grouping module's parts as plain UI, with no grid behind them. */
interface IGridGroupingUi {
    /** What opens and closes the groups a level at a time, with the \`Button\` its slot draws. */
    ExpandCollapse: ((props: IGridGroupingUiExpandCollapseProps) => JSX.Element | null) & IGridGroupingUiExpandCollapseParts;
    /** What opens and closes one group, with the \`Button\` its slot draws. */
    Toggle: ((props: IGridGroupingUiToggleProps) => JSX.Element | null) & IGridGroupingUiToggleParts;
    /** How many records a group holds, with the \`Text\` its slot draws. */
    Count: ((props: IGridGroupingUiCountProps) => JSX.Element | null) & IGridGroupingUiCountParts;
    /** The icon a grouped column shows in its header. */
    Icon: () => JSX.Element;
}

/** The group cells and headers of the grouping module. */
interface IGridGroupingNamespace {
    /** What a group row draws in its grouped column: its value and its chevron. */
    Cell: (props: IGridGroupingCellProps) => JSX.Element;
    /** How many records the group holds, after what it is grouped by. */
    Count: (props: IGridGroupingCountProps) => JSX.Element | null;
    /** Opens and closes the groups a level at a time. */
    ExpansionHeader: (props: IGridGroupingExpansionHeaderProps) => JSX.Element;
    /** The grouping module's parts as plain UI, with no grid behind them. */
    Ui: IGridGroupingUi;
}

/** A row's checkbox, with the \`Checkbox\` its slot draws. */
interface IGridRowSelectionUiCheckboxParts {
    Checkbox: (props: IGridEditingRecordSaveSelectionCellCheckboxRenderProps) => JSX.Element;
}

/** The checkbox that selects every row, with the \`Checkbox\` its slot draws. */
interface IGridRowSelectionUiHeaderCheckboxParts {
    Checkbox: (props: IGridRowSelectionHeaderCheckboxRenderProps) => JSX.Element;
}

/** The row selection module's parts as plain UI, with no grid behind them. */
interface IGridRowSelectionUi {
    /** A row's checkbox, with the \`Checkbox\` its slot draws. */
    Checkbox: ((props: IGridRowSelectionUiCheckboxProps) => JSX.Element | null) & IGridRowSelectionUiCheckboxParts;
    /** The checkbox that selects every row, with the \`Checkbox\` its slot draws. */
    HeaderCheckbox: ((props: IGridRowSelectionUiHeaderCheckboxProps) => JSX.Element | null) & IGridRowSelectionUiHeaderCheckboxParts;
}

/** The checkboxes of the row selection module. */
interface IGridRowSelectionNamespace {
    /** The row's checkbox. */
    Cell: (props: IGridRowSelectionCellProps) => JSX.Element;
    /** The checkbox that selects the cell's record. */
    Checkbox: (props: IGridRowSelectionCheckboxProps) => JSX.Element;
    /** The header of the column the checkboxes live in: what selects every record, and clears them. */
    Header: (props: IGridRowSelectionHeaderProps) => JSX.Element;
    /** The row selection module's parts as plain UI, with no grid behind them. */
    Ui: IGridRowSelectionUi;
}

/** The sorting module's parts as plain UI, with no grid behind them. */
interface IGridSortingUi {
    /** The icon a sorted column shows in its header. */
    Icon: (props: IGridSortingIconRenderProps) => JSX.Element;
}

/** The header icon of the sorting module. */
interface IGridSortingNamespace {
    /** The sorting module's parts as plain UI, with no grid behind them. */
    Ui: IGridSortingUi;
}

/** What a cell says about an invalid value, with the \`Icon\` its slot draws. */
interface IGridUiCellFieldErrorParts {
    Icon: (props: IGridCellFieldErrorIconRenderProps) => JSX.Element;
}

/** What a row is dragged taller by. */
interface IGridUiCellResizeGripParts {
    /** The box measured as the drag starts. */
    Box: (props: IGridCellResizeGripRenderProps) => JSX.Element;
    /** The element the drag starts from. */
    Grip: (props: IGridCellResizeGripHandleRenderProps) => JSX.Element;
}

/** What a cell offers to do, with the \`CommandBar\` its slot draws. */
interface IGridUiCellCommandsParts {
    CommandBar: (props: IGridCellCommandsCommandBarRenderProps) => JSX.Element;
}

/** What stands in for the content while the cell waits, with the \`Shimmer\` its slot draws. */
interface IGridUiCellLoadingParts {
    Shimmer: (props: IGridCellLoadingRenderProps) => JSX.Element;
}

/** What says the value cannot be changed, with the \`Icon\` its slot draws. */
interface IGridUiCellLockIconParts {
    Icon: (props: IGridCellLockIconRenderProps) => JSX.Element;
}

/** What draws a cell, and nothing that knows why. */
interface IGridUiCellNamespace {
    /** The element and surface a cell's content is drawn on. */
    Container: (props: IGridUiCellContainerProps) => JSX.Element | null;
    /** The room the value is drawn in. */
    Control: (props: IGridUiCellControlProps) => JSX.Element | null;
    /** What a cell says about an invalid value, with the \`Icon\` its slot draws. */
    FieldError: ((props: IGridUiCellFieldErrorProps) => JSX.Element | null) & IGridUiCellFieldErrorParts;
    /** What a row is dragged taller by. */
    ResizeGrip: ((props: IGridUiCellResizeGripProps) => JSX.Element | null) & IGridUiCellResizeGripParts;
    /** What a cell offers to do, with the \`CommandBar\` its slot draws. */
    Commands: ((props: IGridUiCellCommandsProps) => JSX.Element | null) & IGridUiCellCommandsParts;
    /** What stands in for the content while the cell waits, with the \`Shimmer\` its slot draws. */
    Loading: ((props: IGridUiCellLoadingProps) => JSX.Element | null) & IGridUiCellLoadingParts;
    /** What says the value cannot be changed, with the \`Icon\` its slot draws. */
    LockIcon: ((props: IGridUiCellLockIconProps) => JSX.Element | null) & IGridUiCellLockIconParts;
}

/** What the header opens its menu with, with the \`CommandBarButton\` its slot draws. */
interface IGridUiColumnHeaderButtonParts {
    CommandBarButton: (props: IGridColumnHeaderRendererHeaderButtonRenderProps) => JSX.Element;
}

/** What the column is called, with the \`Text\` its slot draws. */
interface IGridUiColumnHeaderLabelParts {
    Text: (props: IGridColumnHeaderRendererHeaderLabelRenderProps) => JSX.Element;
}

/** What says the column asks for a value, with the \`Text\` its slot draws. */
interface IGridUiColumnHeaderRequiredMarkerParts {
    Text: (props: IGridColumnHeaderRendererRequiredMarkerRenderProps) => JSX.Element;
}

/** The menu the header opens, with the \`Popup\` its slot draws. */
interface IGridUiColumnHeaderMenuParts {
    Popup: (props: IGridColumnHeaderRendererHeaderMenuRenderProps) => JSX.Element;
}

/** What draws a column header, and nothing that knows which column. */
interface IGridUiColumnHeaderNamespace {
    /** The element the header is drawn in. */
    Container: (props: IGridUiColumnHeaderContainerProps) => JSX.Element | null;
    /** What the header opens its menu with, with the \`CommandBarButton\` its slot draws. */
    Button: ((props: IGridUiColumnHeaderButtonProps) => JSX.Element | null) & IGridUiColumnHeaderButtonParts;
    /** What the header says the column is, drawn in. */
    Content: (props: IGridUiColumnHeaderContentProps) => JSX.Element | null;
    /** What the column is called, with the \`Text\` its slot draws. */
    Label: ((props: IGridUiColumnHeaderLabelProps) => JSX.Element | null) & IGridUiColumnHeaderLabelParts;
    /** What says the column asks for a value, with the \`Text\` its slot draws. */
    RequiredMarker: ((props: IGridUiColumnHeaderRequiredMarkerProps) => JSX.Element | null) & IGridUiColumnHeaderRequiredMarkerParts;
    /** What is drawn before the name. */
    Prefix: (props: IGridUiColumnHeaderPrefixProps) => JSX.Element | null;
    /** What is drawn after the name. */
    Suffix: (props: IGridUiColumnHeaderSuffixProps) => JSX.Element | null;
    /** The menu the header opens, with the \`Popup\` its slot draws. */
    Menu: ((props: IGridUiColumnHeaderMenuProps) => JSX.Element | null) & IGridUiColumnHeaderMenuParts;
}

/** What a row shows while its records load, with the \`Shimmer\` its slot draws. */
interface IGridUiRowLoadingParts {
    Shimmer: (props: IGridUiRowLoadingRenderProps) => JSX.Element;
}

/** What a row shows when its records failed, with the \`MessageBar\` its slot draws. */
interface IGridUiRowErrorParts {
    MessageBar: (props: IGridUiRowErrorRenderProps) => JSX.Element;
}

/** What draws a full-width row, and nothing that knows which row. */
interface IGridUiRowNamespace {
    /** What a row shows while its records load, with the \`Shimmer\` its slot draws. */
    Loading: ((props: IGridUiRowLoadingProps) => JSX.Element | null) & IGridUiRowLoadingParts;
    /** What a row shows when its records failed, with the \`MessageBar\` its slot draws. */
    Error: ((props: IGridUiRowErrorProps) => JSX.Element | null) & IGridUiRowErrorParts;
}

/** An icon before or after the value, with the \`Icon\` its slot draws. */
interface IGridUiValueRendererAffixIconParts {
    Icon: (props: IGridUiValueRendererAffixIconRenderProps) => JSX.Element;
}

/** An option set's values as tags, with the \`Option\` its slot draws. */
interface IGridUiValueRendererOptionSetParts {
    Option: (props: IGridUiValueRendererOptionSetOptionRenderProps) => JSX.Element;
}

/** A value drawn the way its type reads, with the pieces its slots draw. */
interface IGridUiValueRendererParts {
    /** An icon before or after the value, with the \`Icon\` its slot draws. */
    AffixIcon: ((props: IGridUiValueRendererAffixIconProps) => JSX.Element | null) & IGridUiValueRendererAffixIconParts;
    /** A text value. */
    Text: (props: IGridUiValueRendererTextProps2) => JSX.Element;
    /** One link. */
    Link: (props: IGridUiValueRendererLinkProps2) => JSX.Element;
    /** A lookup's links. */
    Lookup: (props: IGridUiValueRendererLookupProps2) => JSX.Element;
    /** A file's link. */
    File: (props: IGridUiValueRendererFileProps2) => JSX.Element;
    /** An option set's values as tags, with the \`Option\` its slot draws. */
    OptionSet: ((props: IGridUiValueRendererOptionSetProps) => JSX.Element | null) & IGridUiValueRendererOptionSetParts;
}

/** The parts as plain UI, with no grid behind them. */
interface IGridUi {
    /** What draws a cell, and nothing that knows why. */
    Cell: IGridUiCellNamespace;
    /** What draws a column header, and nothing that knows which column. */
    ColumnHeader: IGridUiColumnHeaderNamespace;
    /** What draws a full-width row, and nothing that knows which row. */
    Row: IGridUiRowNamespace;
    /** A value drawn the way its type reads, with the pieces its slots draw. */
    ValueRenderer: ((props: IGridUiValueRendererProps) => JSX.Element | null) & IGridUiValueRendererParts;
}

/** The grid around the provider of its \`DatasetControl\`, with the parts it is drawn from. */
interface IGridParts {
    /** A \`Grid\` that holds every row at once. */
    ClientSide: (props: IClientSideGridProps) => JSX.Element;
    /** A \`Grid\` that reads a level at a time, through AG Grid Enterprise's server-side row model. */
    ServerSide: (props: IServerSideGridProps) => JSX.Element;
    /** Everything a cell is drawn from. */
    Cell: IGridCellNamespace;
    /** Everything a column header is drawn from. */
    ColumnHeader: IGridColumnHeaderNamespace;
    /** What the grid draws over its rows. */
    Overlay: IGridOverlayNamespace;
    /** What the grid draws across a whole row. */
    Row: IGridRowNamespace;
    /** What the modules draw over the grid; the grid draws it itself. */
    Surfaces: () => JSX.Element;
    /** A record's value in a cell, drawn by its column's data type. */
    ValueRenderer: (props: IGridValueRenderer) => JSX.Element;
    /** The totals of the aggregation module. */
    Aggregation: IGridAggregationNamespace;
    /** The cells and save status of the editing module. */
    Editing: IGridEditingNamespace;
    /** The filter callout of the filtering module. */
    Filtering: IGridFilteringNamespace;
    /** The group cells and headers of the grouping module. */
    Grouping: IGridGroupingNamespace;
    /** The checkboxes of the row selection module. */
    RowSelection: IGridRowSelectionNamespace;
    /** The header icon of the sorting module. */
    Sorting: IGridSortingNamespace;
    /** The parts as plain UI, with no grid behind them. */
    Ui: IGridUi;
}

/** The row above the records; \`Header.Start\` and \`Header.End\` are its left and right regions. */
interface IDatasetControlHeaderParts {
    /** The header's left region, such as for the view switcher. */
    Start: (props: IDatasetControlHeaderStartProps) => JSX.Element;
    /** The header's right region, such as for the ribbon, Edit columns and the quick find. */
    End: (props: IDatasetControlHeaderEndProps) => JSX.Element;
}

/** The row below the records; \`Footer.Start\` and \`Footer.End\` are its left and right regions. */
interface IDatasetControlFooterParts {
    /** The footer's left region, such as for the record count. */
    Start: (props: IDatasetControlFooterStartProps) => JSX.Element;
    /** The footer's right region, such as for the paging. */
    End: (props: IDatasetControlFooterEndProps) => JSX.Element;
}

/** The panel the user's views are managed in, with the pieces its slots draw. */
interface IDatasetControlUserQueriesUiManageViewsPanelParts {
    /** The Fluent panel. */
    Drawer: (props: IDatasetControlUserQueriesManageViewsPanelRenderProps) => JSX.Element;
    /** The close button in its footer. */
    CloseButton: (props: IDatasetControlUserQueriesCloseButtonRenderProps) => JSX.Element;
}

/** The user queries' UI as plain components, with no control behind them. */
interface IDatasetControlUserQueriesUi {
    /** The panel the user's views are managed in, with the pieces its slots draw. */
    ManageViewsPanel: ((props: IDatasetControlUserQueriesUiManageViewsPanelProps) => JSX.Element | null) & IDatasetControlUserQueriesUiManageViewsPanelParts;
}

/** Saving and managing the user's own views; goes inside \`ViewSwitcher\`, with the user queries module. */
interface IDatasetControlUserQueriesParts {
    /** The user's views as an editable, sortable and filterable DatasetControl. */
    ManageViews: (props: IDatasetControlUserQueriesManageViewsProps) => JSX.Element;
    /** The ribbon of \`ManageViews\`: Save, and Delete for the selected views. */
    ManageViewsRibbon: (props: IDatasetControlUserQueriesManageViewsRibbonProps) => JSX.Element;
    /** The user queries' UI as plain components, with no control behind them. */
    Ui: IDatasetControlUserQueriesUi;
}

/** The placeholder shown while the control loads, with the \`Shimmer\` its slot draws. */
interface IDatasetControlUiSkeletonParts {
    Shimmer: (props: IDatasetControlUserQueriesSkeletonShimmerProps) => JSX.Element;
}

/** A button in the header, with the \`CommandButton\` its slot draws. */
interface IDatasetControlUiHeaderButtonParts {
    CommandButton: (props: IDatasetControlEditColumnsHeaderButtonRenderProps) => JSX.Element;
}

/** The row above the records, with its regions, its \`Button\` and its \`Item\` boxes. */
interface IDatasetControlUiHeaderParts {
    /** The header's left region. */
    Start: (props: IDatasetControlUiHeaderStartProps) => JSX.Element | null;
    /** The header's right region. */
    End: (props: IDatasetControlUiHeaderEndProps) => JSX.Element | null;
    /** A button in the header, with the \`CommandButton\` its slot draws. */
    Button: ((props: IDatasetControlUiHeaderButtonProps) => JSX.Element | null) & IDatasetControlUiHeaderButtonParts;
    /** The box around one child of a region, hidden while another part has the header. */
    Item: (props: {
        children?: React.ReactNode;
    }) => JSX.Element;
    /** Wraps each child in an \`Item\`. */
    Items: (props: {
        children?: React.ReactNode;
    }) => JSX.Element;
}

/** The row below the records, with its regions. */
interface IDatasetControlUiFooterParts {
    /** The footer's left region. */
    Start: (props: IDatasetControlUiFooterStartProps) => JSX.Element | null;
    /** The footer's right region. */
    End: (props: IDatasetControlUiFooterEndProps) => JSX.Element | null;
}

/** The sentence and the columns a search matches on. */
interface IDatasetControlUiQuickFindCalloutColumnListParts {
    /** The sentence above the columns. */
    Description: (props: IDatasetControlQuickFindListDescriptionRenderProps) => JSX.Element;
    /** One column. */
    Column: (props: IDatasetControlQuickFindListColumnRenderProps) => JSX.Element;
}

/** Shown while the query starts with a wildcard. */
interface IDatasetControlUiQuickFindCalloutLikeWarningParts {
    /** The warning icon. */
    Icon: (props: IDatasetControlQuickFindWarningIconRenderProps) => JSX.Element;
    /** The warning text. */
    Text: (props: IDatasetControlQuickFindWarningTextRenderProps) => JSX.Element;
}

/** The callout that explains how the search matches. */
interface IDatasetControlUiQuickFindCalloutParts {
    /** The Fluent callout. */
    Popup: (props: IUiCalloutRenderProps) => JSX.Element;
    /** The sentence and the columns a search matches on. */
    ColumnList: ((props: IDatasetControlUiQuickFindCalloutColumnListProps) => JSX.Element | null) & IDatasetControlUiQuickFindCalloutColumnListParts;
    /** Shown while the query starts with a wildcard. */
    LikeWarning: ((props: IDatasetControlUiQuickFindCalloutLikeWarningProps) => JSX.Element | null) & IDatasetControlUiQuickFindCalloutLikeWarningParts;
}

/** The search button drawn while the quick find is compact. */
interface IDatasetControlUiQuickFindCompactButtonParts {
    IconButton: (props: IDatasetControlQuickFindCompactButtonRenderProps) => JSX.Element;
}

/** The search field, with the pieces its slots draw. */
interface IDatasetControlUiQuickFindParts {
    /** The box around the field. */
    Box: (props: IDatasetControlQuickFindRenderProps) => JSX.Element;
    /** The search field. */
    TextField: (props: IDatasetControlQuickFindTextFieldRenderProps) => JSX.Element;
    /** The callout that explains how the search matches. */
    Callout: ((props: IDatasetControlUiQuickFindCalloutProps) => JSX.Element | null) & IDatasetControlUiQuickFindCalloutParts;
    /** The search button drawn while the quick find is compact. */
    CompactButton: ((props: IDatasetControlUiQuickFindCompactButtonProps) => JSX.Element | null) & IDatasetControlUiQuickFindCompactButtonParts;
}

/** The field the user types a page number into, with the \`TextField\` its slot draws. */
interface IDatasetControlUiPaginationPageNumberFieldParts {
    TextField: (props: IDatasetControlPaginationPageNumberFieldRenderProps) => JSX.Element;
}

/** The page buttons, with the pieces its slots draw. */
interface IDatasetControlUiPaginationParts {
    /** A first, previous, next or last page button. */
    Button: (props: IDatasetControlPaginationButtonRenderProps) => JSX.Element;
    /** The field the user types a page number into, with the \`TextField\` its slot draws. */
    PageNumberField: ((props: IDatasetControlUiPaginationPageNumberFieldProps) => JSX.Element | null) & IDatasetControlUiPaginationPageNumberFieldParts;
}

/** The empty state, with the pieces its slots draw. */
interface IDatasetControlUiEmptyStateParts {
    /** The icon above the message. */
    Icon: (props: IDatasetControlEmptyStateIconRenderProps) => JSX.Element;
    /** The message. */
    Text: (props: IDatasetControlEmptyStateTextRenderProps) => JSX.Element;
}

/** The save and cancel buttons. */
interface IDatasetControlUiEditColumnsPanelFooterParts {
    /** The save button. */
    SaveButton: (props: IDatasetControlEditColumnsSaveButtonRenderProps) => JSX.Element;
    /** The cancel button. */
    CancelButton: (props: IDatasetControlEditColumnsCancelButtonRenderProps) => JSX.Element;
}

/** The panel the column editor sits in. */
interface IDatasetControlUiEditColumnsPanelParts {
    /** The Fluent panel. */
    Drawer: (props: IDatasetControlEditColumnsPanelRenderProps) => JSX.Element;
    /** The commands above the selectors. */
    Commands: (props: IDatasetControlEditColumnsPanelCommandsRenderProps) => JSX.Element | null;
    /** The save and cancel buttons. */
    Footer: ((props: IDatasetControlUiEditColumnsPanelFooterProps) => JSX.Element | null) & IDatasetControlUiEditColumnsPanelFooterParts;
}

/** The select the column editor's pickers are built on. */
interface IDatasetControlUiEditColumnsSelectorParts {
    /** The label above the select. */
    Label: (props: IDatasetControlEditColumnsSelectorLabelRenderProps) => JSX.Element;
    /** One option. */
    Option: <TOption>(props: IDatasetControlEditColumnsSelectorOptionRenderProps<TOption>) => JSX.Element;
}

/** One chosen column, with the pieces its slots draw. */
interface IDatasetControlUiEditColumnsColumnListColumnParts {
    /** The dragged element. */
    Box: (props: IDatasetControlEditColumnsListColumnRenderProps) => JSX.Element;
    /** The column's name. */
    Text: (props: IDatasetControlEditColumnsColumnTextRenderProps) => JSX.Element;
    /** The column's commands. */
    Commands: (props: IDatasetControlEditColumnsColumnCommandsRenderProps) => JSX.Element;
}

/** The list of chosen columns, reordered by dragging. */
interface IDatasetControlUiEditColumnsColumnListParts {
    /** One chosen column, with the pieces its slots draw. */
    Column: ((props: IDatasetControlUiEditColumnsColumnListColumnProps) => JSX.Element | null) & IDatasetControlUiEditColumnsColumnListColumnParts;
}

/** The column editor's pieces. */
interface IDatasetControlUiEditColumnsNamespace {
    /** The panel the column editor sits in. */
    Panel: ((props: IDatasetControlUiEditColumnsPanelProps) => JSX.Element | null) & IDatasetControlUiEditColumnsPanelParts;
    /** The select the column editor's pickers are built on. */
    Selector: (<TOption, IsMulti extends boolean = false>(props: IDatasetControlUiEditColumnsSelectorProps<TOption, IsMulti> & {
        ref?: any;
    }) => JSX.Element | null) & IDatasetControlUiEditColumnsSelectorParts;
    /** The picker of the entity columns are added from. */
    ScopeSelector: (props: IDatasetControlUiEditColumnsScopeSelectorProps) => JSX.Element;
    /** The picker of the column to add. */
    ColumnSelector: (props: IDatasetControlUiEditColumnsColumnSelectorProps) => JSX.Element;
    /** The list of chosen columns, reordered by dragging. */
    ColumnList: ((props: IDatasetControlUiEditColumnsColumnListProps) => JSX.Element) & IDatasetControlUiEditColumnsColumnListParts;
}

/** The parts as plain UI, with no control behind them. */
interface IDatasetControlUi {
    /** The control's outer box. */
    Container: (props: IDatasetControlUiContainerProps) => JSX.Element | null;
    /** The placeholder shown while the control loads, with the \`Shimmer\` its slot draws. */
    Skeleton: ((props: IDatasetControlUiSkeletonProps) => JSX.Element | null) & IDatasetControlUiSkeletonParts;
    /** The row above the records, with its regions, its \`Button\` and its \`Item\` boxes. */
    Header: ((props: IDatasetControlUiHeaderProps) => JSX.Element) & IDatasetControlUiHeaderParts;
    /** What fills the height the header and footer leave. */
    Body: (props: IDatasetControlUiBodyProps) => JSX.Element | null;
    /** The row below the records, with its regions. */
    Footer: ((props: IDatasetControlUiFooterProps) => JSX.Element | null) & IDatasetControlUiFooterParts;
    /** The button that lists the views. */
    ViewSwitcher: (props: IDatasetControlUiViewSwitcherProps) => JSX.Element | null;
    /** The search field, with the pieces its slots draw. */
    QuickFind: ((props: IDatasetControlUiQuickFindProps) => JSX.Element | null) & IDatasetControlUiQuickFindParts;
    /** The page buttons, with the pieces its slots draw. */
    Pagination: ((props: IDatasetControlUiPaginationProps) => JSX.Element | null) & IDatasetControlUiPaginationParts;
    /** The record range and the page size menu. */
    PageSizeSwitcher: (props: IDatasetControlUiPageSizeSwitcherProps) => JSX.Element | null;
    /** The empty state, with the pieces its slots draw. */
    EmptyState: ((props: IDatasetControlUiEmptyStateProps) => JSX.Element | null) & IDatasetControlUiEmptyStateParts;
    /** The column editor's pieces. */
    EditColumns: IDatasetControlUiEditColumnsNamespace;
}

/** Loads the provider through \`onLoad\` and holds every part of the control. */
interface IDatasetControlParts {
    /** The row above the records; \`Header.Start\` and \`Header.End\` are its left and right regions. */
    Header: ((props: IDatasetControlHeaderProps) => JSX.Element) & IDatasetControlHeaderParts;
    /** What fills the height the header and footer leave, holding what shows the records. */
    Body: (props: IDatasetControlBodyProps) => JSX.Element;
    /** The row below the records; \`Footer.Start\` and \`Footer.End\` are its left and right regions. */
    Footer: ((props: IDatasetControlFooterProps) => JSX.Element) & IDatasetControlFooterParts;
    /** Switches between the views its \`onLoad\` returns. */
    ViewSwitcher: (props: IDatasetControlViewSwitcherAdapterProps) => JSX.Element;
    /** The shared \`Ribbon\`, loaded again whenever the selected records change. */
    Ribbon: (props: IDatasetControlRibbonProps) => JSX.Element;
    /** Searches the records. */
    QuickFind: (props: IDatasetControlQuickFindAdapterProps) => JSX.Element;
    /** Provides the control's \`notifications\` part and draws its messages, such as the provider's load error. */
    Notifications: (props: IDatasetControlNotificationsNotificationBarProps) => JSX.Element;
    /** Moves between the pages. */
    Pagination: (props: IDatasetControlPaginationAdapterProps) => JSX.Element;
    /** Picks how many records a page holds, and shows which of them it shows. */
    PageSizeSwitcher: (props: IDatasetControlPageSizeSwitcherAdapterProps) => JSX.Element;
    /** The empty state in place of what shows the records while the provider has none. */
    EmptyState: (props: IDatasetControlEmptyStateProps) => JSX.Element;
    /** The button that opens the column editor, and the editor itself. */
    EditColumns: (props: IDatasetControlEditColumnsAdapterProps) => JSX.Element;
    /** What the modules draw in the control; the control draws it itself. */
    Surfaces: () => JSX.Element;
    /** Saving and managing the user's own views; goes inside \`ViewSwitcher\`, with the user queries module. */
    UserQueries: { Root: (props: IUserQueriesProps) => JSX.Element | null } & IDatasetControlUserQueriesParts;
    /** The parts as plain UI, with no control behind them. */
    Ui: IDatasetControlUi;
}

/** The command bar the commands are drawn in, with the \`Commands\` its slot draws. */
interface IRibbonUiCommandBarParts {
    Commands: (props: IRibbonUiCommandBarRenderProps2) => JSX.Element;
}

/** The placeholder shown until the first load finishes, with the \`Bar\` its slot draws. */
interface IRibbonUiShimmerParts {
    Bar: (props: IRibbonUiShimmerRenderProps2) => JSX.Element;
}

/** The ribbon as plain UI, with no runtime behind it. */
interface IRibbonUi {
    /** The command bar the commands are drawn in, with the \`Commands\` its slot draws. */
    CommandBar: ((props: IRibbonUiCommandBarProps) => JSX.Element | null) & IRibbonUiCommandBarParts;
    /** The placeholder shown until the first load finishes, with the \`Bar\` its slot draws. */
    Shimmer: ((props: IRibbonUiShimmerProps) => JSX.Element | null) & IRibbonUiShimmerParts;
}

/** A command bar of the commands \`onLoad\` returns: actions run when clicked, menus open. */
interface IRibbonParts {
    /** The ribbon as plain UI, with no runtime behind it. */
    Ui: IRibbonUi;
}

/** The round check an item is ticked off with, with the pieces its slots draw. */
interface IChecklistUiCompletionCheckboxParts {
    /** The button with the checkbox role. */
    Button: (props: IChecklistCompletionCellCompletionCheckboxRenderProps) => JSX.Element;
    /** The check inside it. */
    Check: (props: IChecklistCompletionCellCheckboxCheckRenderProps) => JSX.Element;
}

/** An item's name, struck through once finished, with the \`Box\` its slot draws. */
interface IChecklistUiNameCellParts {
    Box: (props: IChecklistNameCellRenderProps) => JSX.Element;
}

/** The checklist's parts as plain UI, with no grid behind them. */
interface IChecklistUi {
    /** The round check an item is ticked off with, with the pieces its slots draw. */
    CompletionCheckbox: ((props: IChecklistUiCompletionCheckboxProps) => JSX.Element | null) & IChecklistUiCompletionCheckboxParts;
    /** An item's name, struck through once finished, with the \`Box\` its slot draws. */
    NameCell: ((props: IChecklistUiNameCellProps) => JSX.Element | null) & IChecklistUiNameCellParts;
}

/** A checklist over the provider's records, with the parts it is drawn from. */
interface IChecklistParts {
    /** The cell an item is ticked off in. */
    CompletionCell: (props: IChecklistCompletionCellProps) => JSX.Element;
    /** The cell of an item's name, struck through once the item is finished. */
    NameCell: (props: IChecklistNameCellProps) => JSX.Element;
    /** The checklist's parts as plain UI, with no grid behind them. */
    Ui: IChecklistUi;
}

/** A \`DatasetControl\` of tasks, with the parts the task grid adds to it. */
interface ITaskGridDatasetControlParts {
    /** A menu of the task grid's toggles, such as Show hierarchy. */
    Settings: (props: ITaskGridDatasetControlSettingsProps) => JSX.Element | null;
    /** \`DatasetControl.PageSizeSwitcher\` showing the task count, always disabled. */
    PageSizeSwitcher: (props: ITaskGridDatasetControlPageSizeSwitcherProps) => JSX.Element;
    /** \`DatasetControl.Ribbon\`, its items passed through \`hooks.ribbonCommandUi\`. */
    Ribbon: (props: ITaskGridDatasetControlRibbonProps) => JSX.Element;
}

/** How many dependencies a task has in one direction, with the \`Icon\`, \`Arrow\` and \`Count\` its slots draw. */
interface ITaskGridDependenciesUiCountParts {
    /** A link icon before the count. */
    Icon: (props: ITaskGridDependenciesUiCountIconRenderProps) => JSX.Element;
    /** An arrow pointing down for predecessors and up for successors. */
    Arrow: (props: ITaskGridDependenciesUiCountArrowRenderProps) => JSX.Element;
    /** The number of dependencies as text. */
    Count: (props: ITaskGridDependenciesUiCountTextRenderProps) => JSX.Element;
}

/** The dependencies module's parts as plain UI, with no runtime behind them. */
interface ITaskGridDependenciesUi {
    /** How many dependencies a task has in one direction, with the \`Icon\`, \`Arrow\` and \`Count\` its slots draw. */
    Count: ((props: ITaskGridDependenciesUiCountProps) => JSX.Element | null) & ITaskGridDependenciesUiCountParts;
}

/** The cells of the dependencies module. */
interface ITaskGridDependenciesNamespace {
    /** A dependencies cell counting the tasks this one waits on or that wait on it. */
    Cell: (props: IGridCellParams) => JSX.Element;
    /** The dependencies module's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGridDependenciesUi;
}

/** How far a checklist has got, with the \`Icon\` and \`Text\` its slots draw. */
interface ITaskGridTaskChecklistUiProgressParts {
    /** A completed icon before the text. */
    Icon: (props: ITaskGridTaskChecklistUiProgressIconRenderProps) => JSX.Element;
    /** The progress as \`done/total\`. */
    Text: (props: ITaskGridTaskChecklistUiProgressTextRenderProps) => JSX.Element;
}

/** The task checklist module's parts as plain UI, with no runtime behind them. */
interface ITaskGridTaskChecklistUi {
    /** How far a checklist has got, with the \`Icon\` and \`Text\` its slots draw. */
    Progress: ((props: ITaskGridTaskChecklistUiProgressProps) => JSX.Element | null) & ITaskGridTaskChecklistUiProgressParts;
}

/** The cells of the task checklist module. */
interface ITaskGridTaskChecklistNamespace {
    /** A checklist cell with the task's progress as \`done/total\`. */
    Cell: (props: IGridCellParams) => JSX.Element;
    /** The task checklist module's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGridTaskChecklistUi;
}

/** One record of a lookup-many value, with its \`Colorful\` and \`Person\` appearances. */
interface ITaskGridLookupManyUiPillParts {
    /** A record drawn as a tag tinted with its own colour. */
    Colorful: (props: ITaskGridLookupManyUiPillColorfulProps) => JSX.Element;
    /** A person drawn as their avatar, named in its tooltip. */
    Person: (props: ITaskGridLookupManyUiPillPersonProps) => JSX.Element;
}

/** A lookup-many value on one line, with the \`Overflow\` its slot draws. */
interface ITaskGridLookupManyUiPillsParts {
    /** A \`+N\` tag that lists the records it stands for when pointed at. */
    Overflow: (props: ITaskGridLookupManyUiPillsOverflowRenderProps) => JSX.Element;
}

/** A multi-record picker over any provider, with the pieces its slots draw and its option appearances. */
interface ITaskGridLookupManyUiSelectParts {
    /** A react-select picker of records, searched as the user types. */
    Picker: (props: ITaskGridLookupManyUiSelectRenderProps) => JSX.Element;
    /** An offered record's name. */
    Option: (props: ITaskGridLookupManyUiSelectOptionRenderProps) => JSX.Element;
    /** A record offered with a dot in its colour. */
    ColorfulOption: (props: ITaskGridLookupManyUiSelectColorfulOptionProps) => JSX.Element;
    /** A person offered with their avatar. */
    PersonOption: (props: ITaskGridLookupManyUiSelectPersonOptionProps) => JSX.Element;
}

/** The filter's Apply and Clear, with the buttons their slots draw. */
interface ITaskGridLookupManyUiFilterButtonsParts {
    /** A primary button that applies the filter. */
    ApplyButton: (props: ITaskGridLookupManyUiFilterApplyButtonRenderProps) => JSX.Element;
    /** A default button that clears what the filter compares with. */
    ClearButton: (props: ITaskGridLookupManyUiFilterClearButtonRenderProps) => JSX.Element;
}

/** A lookup-many column's filter with an operator, its value, and Apply and Clear. */
interface ITaskGridLookupManyUiFilterParts {
    /** The operators as an option set field. */
    Operator: (props: ITaskGridLookupManyUiFilterOperatorRenderProps) => JSX.Element;
    /** The text as a text field that takes focus. */
    Text: (props: ITaskGridLookupManyUiFilterTextRenderProps) => JSX.Element;
    /** The filter's Apply and Clear, with the buttons their slots draw. */
    Buttons: ((props: ITaskGridLookupManyUiFilterButtonsProps) => JSX.Element | null) & ITaskGridLookupManyUiFilterButtonsParts;
}

/** The lookup-many module's parts as plain UI, with no runtime behind them. */
interface ITaskGridLookupManyUi {
    /** One record of a lookup-many value, with its \`Colorful\` and \`Person\` appearances. */
    Pill: ((props: ITaskGridLookupManyUiPillProps) => JSX.Element) & ITaskGridLookupManyUiPillParts;
    /** A lookup-many value on one line, with the \`Overflow\` its slot draws. */
    Pills: ((props: ITaskGridLookupManyUiPillsProps) => JSX.Element | null) & ITaskGridLookupManyUiPillsParts;
    /** A multi-record picker over any provider, with the pieces its slots draw and its option appearances. */
    Select: ((props: ITaskGridLookupManyUiSelectProps) => JSX.Element | null) & ITaskGridLookupManyUiSelectParts;
    /** A popup cell editor's box, kept inside the grid. */
    EditorPopup: (props: ITaskGridLookupManyUiEditorPopupProps) => JSX.Element | null;
    /** A lookup-many column's filter with an operator, its value, and Apply and Clear. */
    Filter: ((props: ITaskGridLookupManyUiFilterProps) => JSX.Element) & ITaskGridLookupManyUiFilterParts;
}

/** The cells, header and filter of the lookup-many module. */
interface ITaskGridLookupManyNamespace {
    /** A lookup-many cell with its records on one line and the rest in a hoverable \`+N\`. */
    Cell: (props: IGridCellParams) => JSX.Element;
    /** A lookup-many cell being edited in a picker popped out over the cell. */
    CellEditor: (props: IGridCellParams & Pick<any, 'eventKey'>) => JSX.Element;
    /** A lookup-many column's header with the module's filter callout. */
    ColumnHeader: (props: React.ComponentProps<typeof Grid.ColumnHeader.Renderer>) => JSX.Element;
    /** A lookup-many column's filter callout, writing the condition into the tasks' filter. */
    FilterCallout: () => JSX.Element;
    /** The lookup-many module's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGridLookupManyUi;
}

/** A virtualized list of records, each a button that picks it, with the \`Window\` and \`Record\` its slots draw. */
interface ITaskGridTemplatesUiRecordSelectorListParts {
    /** A react-window list drawing only the records in view. */
    Window: (props: ITaskGridTemplatesRecordSelectorListRenderProps) => JSX.Element;
    /** A command bar button that picks the record. */
    Record: (props: ITaskGridTemplatesRecordSelectorListRecordRenderProps) => JSX.Element;
}

/** What a record selector is drawn from. */
interface ITaskGridTemplatesUiRecordSelectorNamespace {
    /** The fixed-size box a record selector's search, list and paging are drawn in. */
    Frame: (props: ITaskGridTemplatesUiRecordSelectorFrameProps) => JSX.Element | null;
    /** A virtualized list of records, each a button that picks it, with the \`Window\` and \`Record\` its slots draw. */
    List: ((props: ITaskGridTemplatesUiRecordSelectorListProps) => JSX.Element | null) & ITaskGridTemplatesUiRecordSelectorListParts;
}

/** The templates module's parts as plain UI, with no runtime behind them. */
interface ITaskGridTemplatesUi {
    /** What a record selector is drawn from. */
    RecordSelector: ITaskGridTemplatesUiRecordSelectorNamespace;
}

/** The selectors of the templates module. */
interface ITaskGridTemplatesNamespace {
    /** The template selector over a provider the module makes each time it opens. */
    TemplateSelector: (props: ITaskGridTemplatesTemplateSelectorProps) => JSX.Element;
    /** A searchable, paged, virtualized single-record picker over any provider. */
    RecordSelector: (props: ITaskGridTemplatesRecordSelectorProps) => JSX.Element;
    /** The templates module's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGridTemplatesUi;
}

/** A button opening a menu of toggles, with the \`Button\` its slot draws. */
interface ITaskGridUiDatasetControlSettingsParts {
    Button: (props: ITaskGridDatasetControlSettingsRenderProps) => JSX.Element;
}

/** What the task grid adds to its \`DatasetControl\`. */
interface ITaskGridUiDatasetControlNamespace {
    /** A button opening a menu of toggles, with the \`Button\` its slot draws. */
    Settings: ((props: ITaskGridUiDatasetControlSettingsProps) => JSX.Element | null) & ITaskGridUiDatasetControlSettingsParts;
}

/** What the subject cell draws besides the grid's own cell parts. */
interface ITaskGridUiTreeCellNamespace {
    /** The room before a task's subject that shows how deep in the tree it is. */
    Indent: (props: ITaskGridUiTreeCellIndentProps) => JSX.Element | null;
}

/** A bar filled to the value, with the \`Bar\` its slot draws. */
interface ITaskGridUiPercentCompleteCellProgressParts {
    Bar: (props: ITaskGridPercentCompleteCellProgressRenderProps) => JSX.Element;
}

/** What the percent complete cell draws while it is not edited. */
interface ITaskGridUiPercentCompleteCellNamespace {
    /** A bar filled to the value, with the \`Bar\` its slot draws. */
    Progress: ((props: ITaskGridUiPercentCompleteCellProgressProps) => JSX.Element | null) & ITaskGridUiPercentCompleteCellProgressParts;
}

/** What a task's row commands cell draws. */
interface ITaskGridUiTaskCommandsCellNamespace {
    /** The element the commands are drawn in, spanning the cell. */
    Container: (props: ITaskGridUiTaskCommandsCellContainerProps) => JSX.Element | null;
    /** The first command on the bar and the others in its menu. */
    CommandBar: (props: ITaskGridUiTaskCommandsCellCommandBarProps) => JSX.Element | null;
}

/** The task grid's parts as plain UI, with no runtime behind them. */
interface ITaskGridUi {
    /** What the task grid adds to its \`DatasetControl\`. */
    DatasetControl: ITaskGridUiDatasetControlNamespace;
    /** What the subject cell draws besides the grid's own cell parts. */
    TreeCell: ITaskGridUiTreeCellNamespace;
    /** What the percent complete cell draws while it is not edited. */
    PercentCompleteCell: ITaskGridUiPercentCompleteCellNamespace;
    /** What a task's row commands cell draws. */
    TaskCommandsCell: ITaskGridUiTaskCommandsCellNamespace;
}

/** The tasks of a \`TaskGrid.DatasetControl\`, drawn as a tree in its body. */
interface ITaskGridParts {
    /** A \`DatasetControl\` of tasks, with the parts the task grid adds to it. */
    DatasetControl: ((props: ITaskGridDatasetControlTaskDatasetControlProps) => JSX.Element) & ITaskGridDatasetControlParts;
    /** The subject cell, indented by its level with the chevron that opens the task. */
    TreeCell: (props: ITaskGridTreeCellProps) => JSX.Element;
    /** Expands or collapses the tasks a level at a time. */
    ExpansionHeader: (props: ITaskGridExpansionHeaderProps) => JSX.Element;
    /** The cell of a task's row commands, the first spanning the cell and the rest in its menu. */
    TaskCommandsCell: (props: ITaskGridTaskCommandsCellProps) => JSX.Element;
    /** The percent complete cell, a progress bar edited as a number. */
    PercentCompleteCell: (props: ITaskGridPercentCompleteCellProps) => JSX.Element;
    /** The cells of the dependencies module. */
    Dependencies: ITaskGridDependenciesNamespace;
    /** The cells of the task checklist module. */
    TaskChecklist: ITaskGridTaskChecklistNamespace;
    /** The cells, header and filter of the lookup-many module. */
    LookupMany: ITaskGridLookupManyNamespace;
    /** The selectors of the templates module. */
    Templates: ITaskGridTemplatesNamespace;
    /** The task grid's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGridUi;
}

/** A zero-width column at a date, down the whole timeline, with the \`Box\` its slot draws. */
interface ITaskGanttMarkersUiColumnParts {
    /** A box placed at the marker's offset. */
    Box: (props: ITaskGanttMarkersUiColumnRenderProps) => JSX.Element;
}

/** The part of a column below the scale, where the line runs, with the \`Box\` its slot draws. */
interface ITaskGanttMarkersUiTrackParts {
    /** A box starting under the scale. */
    Box: (props: ITaskGanttMarkersUiTrackRenderProps) => JSX.Element;
}

/** The part of a column on the scale, where the chip sits, with the \`Box\` its slot draws. */
interface ITaskGanttMarkersUiScaleParts {
    /** A box as tall as the scale, lifting the chip to its row. */
    Box: (props: ITaskGanttMarkersUiScaleRenderProps) => JSX.Element;
}

/** A vertical line down the timeline, with the \`Stroke\` its slot draws. */
interface ITaskGanttMarkersUiLineParts {
    /** A solid or dashed stroke in the marker's colour. */
    Stroke: (props: ITaskGanttMarkersUiLineRenderProps) => JSX.Element;
}

/** A marker's label on the scale, with the \`Label\` its slot draws. */
interface ITaskGanttMarkersUiChipParts {
    /** The chip's text, cut off at its width, with its title as a tooltip. */
    Label: (props: ITaskGanttMarkersUiChipRenderProps) => JSX.Element;
}

/** The markers module's parts as plain UI, with no runtime behind them. */
interface ITaskGanttMarkersUi {
    /** A layer over the timeline, above the bars, that lets the pointer through. */
    Layer: (props: ITaskGanttMarkersUiLayerProps) => JSX.Element | null;
    /** A zero-width column at a date, down the whole timeline, with the \`Box\` its slot draws. */
    Column: ((props: ITaskGanttMarkersUiColumnProps) => JSX.Element | null) & ITaskGanttMarkersUiColumnParts;
    /** The part of a column below the scale, where the line runs, with the \`Box\` its slot draws. */
    Track: ((props: ITaskGanttMarkersUiTrackProps) => JSX.Element | null) & ITaskGanttMarkersUiTrackParts;
    /** The part of a column on the scale, where the chip sits, with the \`Box\` its slot draws. */
    Scale: ((props: ITaskGanttMarkersUiScaleProps) => JSX.Element | null) & ITaskGanttMarkersUiScaleParts;
    /** A vertical line down the timeline, with the \`Stroke\` its slot draws. */
    Line: ((props: ITaskGanttMarkersUiLineProps) => JSX.Element | null) & ITaskGanttMarkersUiLineParts;
    /** A marker's label on the scale, with the \`Label\` its slot draws. */
    Chip: ((props: ITaskGanttMarkersUiChipProps) => JSX.Element | null) & ITaskGanttMarkersUiChipParts;
}

/** The markers of the markers module, over the timeline. */
interface ITaskGanttMarkersNamespace {
    /** One marker: its line down the timeline and its chip on the scale. */
    Marker: (props: ITaskGanttMarkersMarkerProps) => JSX.Element;
    /** The markers over the timeline, inside the chart so they scroll with it. */
    Layer: () => JSX.Element | null;
    /** The markers module's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGanttMarkersUi;
}

/** The descriptions of the non-working days, one per line, with the \`Popup\` and \`Description\` its slots draw. */
interface ITaskGanttNonWorkingDaysUiTooltipParts {
    /** A Fluent callout centred below the target, without a beak. */
    Popup: (props: IUiCalloutRenderProps) => JSX.Element;
    /** The day's description as text. */
    Description: (props: ITaskGanttNonWorkingDaysUiTooltipDescriptionRenderProps) => JSX.Element;
}

/** The non-working days module's parts as plain UI, with no runtime behind them. */
interface ITaskGanttNonWorkingDaysUi {
    /** The descriptions of the non-working days, one per line, with the \`Popup\` and \`Description\` its slots draw. */
    Tooltip: ((props: ITaskGanttNonWorkingDaysUiTooltipProps) => JSX.Element | null) & ITaskGanttNonWorkingDaysUiTooltipParts;
}

/** The scale tooltip of the non-working days module. */
interface ITaskGanttNonWorkingDaysNamespace {
    /** Finds the shaded scale cell under the pointer and shows its day's descriptions. */
    ScaleTooltip: () => JSX.Element | null;
    /** The non-working days module's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGanttNonWorkingDaysUi;
}

/** What drawing a task shows: the row, the span drawn so far, and its dates, with the pieces its slots draw. */
interface ITaskGanttTaskDrawingUiPreviewParts {
    /** A box placed over the row. */
    Row: (props: ITaskGanttTaskDrawingUiPreviewRowRenderProps) => JSX.Element;
    /** A box placed over the span drawn so far. */
    Span: (props: ITaskGanttTaskDrawingUiPreviewSpanRenderProps) => JSX.Element;
    /** A Fluent callout below and right of the pointer, without a beak. */
    Callout: (props: IUiCalloutRenderProps) => JSX.Element;
    /** The callout's text. */
    Text: (props: ITaskGanttTaskDrawingUiPreviewTextRenderProps) => JSX.Element;
}

/** The task drawing module's parts as plain UI, with no runtime behind them. */
interface ITaskGanttTaskDrawingUi {
    /** What drawing a task shows: the row, the span drawn so far, and its dates, with the pieces its slots draw. */
    Preview: ((props: ITaskGanttTaskDrawingUiPreviewProps) => JSX.Element) & ITaskGanttTaskDrawingUiPreviewParts;
}

/** The gesture and preview of the task drawing module. */
interface ITaskGanttTaskDrawingNamespace {
    /** Ctrl shows the date under the pointer and Ctrl+drag draws a task above that row. */
    Layer: () => JSX.Element | null;
    /** Listens for the drags that draw a task or its dates, and draws the preview. */
    Gesture: (props: ITaskGanttTaskDrawingGestureProps) => JSX.Element | null;
    /** The task drawing module's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGanttTaskDrawingUi;
}

/** The selection band of the task selection module. */
interface ITaskGanttTaskSelectionNamespace {
    /** Shift+drag selects the bars under a band that \`Selecto\` draws. */
    SelectionBoxLayer: () => JSX.Element | null;
}

/** The band at the bottom, below a divider; \`Footer.Start\` and \`Footer.End\` are its two sides. */
interface ITaskGanttTaskTooltipUiFooterParts {
    /** The start, such as a status or a hint. */
    Start: (props: ITaskGanttTaskTooltipUiFooterStartProps) => JSX.Element | null;
    /** The end, such as its buttons. */
    End: (props: ITaskGanttTaskTooltipUiFooterEndProps) => JSX.Element | null;
}

/** The pieces a task tooltip is built from besides its adapters. */
interface ITaskGanttTaskTooltipUi {
    /** Holds the fields below the header. */
    Body: (props: ICardBodyProps) => JSX.Element;
    /** The band at the bottom, below a divider; \`Footer.Start\` and \`Footer.End\` are its two sides. */
    Footer: ((props: ICardFooterProps) => JSX.Element) & ITaskGanttTaskTooltipUiFooterParts;
}

/** The task tooltip module's tooltip, with the parts it is composed of. */
interface ITaskGanttTaskTooltipParts {
    /** The default tooltip, built from the parts below. */
    Renderer: (props: ITaskGanttTaskTooltipRendererProps) => JSX.Element;
    /** The callout next to the pointer. */
    Callout: (props: ITaskGanttTaskTooltipCalloutProps) => JSX.Element;
    /** The task's name, after the colour of its status. */
    Header: (props: ITaskGanttTaskTooltipHeaderProps) => JSX.Element;
    /** Holds the fields, one under another. */
    FieldList: (props: ITaskGanttTaskTooltipFieldListProps) => JSX.Element;
    /** Any column of the task. */
    Field: (props: ITaskGanttTaskTooltipFieldProps) => JSX.Element | null;
    /** The start from the timeline, which runs ahead of the record while the bar is dragged. */
    StartDate: (props: ITaskGanttTaskTooltipStartDateProps) => JSX.Element | null;
    /** The end from the timeline, which runs ahead of the record while the bar is dragged. */
    EndDate: (props: ITaskGanttTaskTooltipEndDateProps) => JSX.Element | null;
    /** The duration from the timeline's start and end. */
    Duration: (props: ITaskGanttTaskTooltipDurationProps) => JSX.Element | null;
    /** The start, end and duration from the timeline, on one line. */
    DateRange: (props: ITaskGanttTaskTooltipDateRangeProps) => JSX.Element | null;
    /** The mapped \`percentComplete\` as a bar. */
    Progress: (props: ITaskGanttTaskTooltipProgressProps) => JSX.Element | null;
    /** The pieces a task tooltip is built from besides its adapters. */
    Ui: ITaskGanttTaskTooltipUi;
}

/** The band at the bottom, below a divider; \`Footer.Start\` and \`Footer.End\` are its two sides. */
interface ITaskGanttLinksUiFooterParts {
    /** The start, such as a status or a hint. */
    Start: (props: ITaskGanttTaskTooltipUiFooterStartProps) => JSX.Element | null;
    /** The end, such as its buttons. */
    End: (props: ITaskGanttTaskTooltipUiFooterEndProps) => JSX.Element | null;
}

/** The pieces a dependency tooltip is built from besides its adapters. */
interface ITaskGanttLinksUi {
    /** Holds the fields below the header. */
    Body: (props: ICardBodyProps) => JSX.Element;
    /** The band at the bottom, below a divider; \`Footer.Start\` and \`Footer.End\` are its two sides. */
    Footer: ((props: ICardFooterProps) => JSX.Element) & ITaskGanttLinksUiFooterParts;
}

/** The links module's dependency tooltip, with the parts it is composed of. */
interface ITaskGanttLinksParts {
    /** The default tooltip, built from the parts below. */
    Renderer: (props: ITaskGanttLinksRendererProps) => JSX.Element;
    /** The callout next to the pointer. */
    Callout: (props: ITaskGanttLinksCalloutProps) => JSX.Element;
    /** The dependency's type. */
    Header: (props: ITaskGanttLinksHeaderProps) => JSX.Element;
    /** Holds the fields, one under another. */
    FieldList: (props: ITaskGanttLinksFieldListProps) => JSX.Element;
    /** The name of the task at one end of the dependency. */
    Task: (props: ITaskGanttLinksTaskProps) => JSX.Element;
    /** The name of the dependency's predecessor. */
    Predecessor: (props: ITaskGanttLinksPredecessorProps) => JSX.Element;
    /** The name of the dependency's successor. */
    Successor: (props: ITaskGanttLinksSuccessorProps) => JSX.Element;
    /** The dates the dependency links. */
    DateRange: (props: ITaskGanttLinksDateRangeProps) => JSX.Element | null;
    /** The pieces a dependency tooltip is built from besides its adapters. */
    Ui: ITaskGanttLinksUi;
}

/** What stands in for the Gantt while it loads, with the \`Shimmer\` its slot draws. */
interface ITaskGanttUiSkeletonParts {
    /** A shimmering placeholder shaped like a time scale over rows of bars. */
    Shimmer: (props: ITaskGanttSkeletonShimmerProps) => JSX.Element;
}

/** The zoom slider, with the \`Slider\` and \`ZoomButton\` its slots draw. */
interface ITaskGanttUiZoomSliderParts {
    /** A Fluent slider without its value. */
    Slider: (props: ITaskGanttZoomSliderInputRenderProps) => JSX.Element;
    /** A plus or minus icon button that zooms a step, or repeatedly while held. */
    ZoomButton: (props: ITaskGanttZoomSliderZoomButtonRenderProps) => JSX.Element;
}

/** The grid's and the Gantt's panes side by side, with the \`Group\`, \`Pane\` and \`Handle\` its slots draw. */
interface ITaskGanttUiSplitParts {
    /** A horizontal react-resizable-panels group reporting the Gantt's share. */
    Group: (props: ITaskGanttSplitRenderProps) => JSX.Element;
    /** A react-resizable-panels panel that can shrink to nothing. */
    Pane: (props: ITaskGanttSplitPaneRenderProps) => JSX.Element;
    /** A react-resizable-panels resize handle. */
    Handle: (props: ITaskGanttSplitHandleRenderProps) => JSX.Element;
}

/** The callout a tooltip is drawn in, next to a point, with the \`Popup\` its slot draws. */
interface ITaskGanttUiTooltipCalloutParts {
    /** A Fluent callout below and right of the point, without a beak. */
    Popup: (props: IUiCalloutRenderProps) => JSX.Element;
}

/** What the Gantt's tooltips are drawn in. */
interface ITaskGanttUiTooltipNamespace {
    /** The callout a tooltip is drawn in, next to a point, with the \`Popup\` its slot draws. */
    Callout: ((props: ITaskGanttUiTooltipCalloutProps) => JSX.Element | null) & ITaskGanttUiTooltipCalloutParts;
}

/** The Gantt's parts as plain UI, with no runtime behind them. */
interface ITaskGanttUi {
    /** The area the chart is drawn into. */
    Chart: (props: ITaskGanttUiChartProps) => JSX.Element | null;
    /** A translucent cover that blocks the chart beneath it. */
    Overlay: (props: ITaskGanttUiOverlayProps) => JSX.Element | null;
    /** What stands in for the Gantt while it loads, with the \`Shimmer\` its slot draws. */
    Skeleton: ((props: ITaskGanttUiSkeletonProps) => JSX.Element | null) & ITaskGanttUiSkeletonParts;
    /** The zoom slider, with the \`Slider\` and \`ZoomButton\` its slots draw. */
    ZoomSlider: ((props: ITaskGanttUiZoomSliderProps) => JSX.Element | null) & ITaskGanttUiZoomSliderParts;
    /** The grid's and the Gantt's panes side by side, with the \`Group\`, \`Pane\` and \`Handle\` its slots draw. */
    Split: ((props: ITaskGanttUiSplitProps) => JSX.Element | null) & ITaskGanttUiSplitParts;
    /** What the Gantt's tooltips are drawn in. */
    Tooltip: ITaskGanttUiTooltipNamespace;
}

/** The tasks of a \`TaskGrid.DatasetControl\` on a timeline, row for row with the \`TaskGrid\`. */
interface ITaskGanttParts {
    /** The Gantt's zoom, for the header. */
    ZoomSlider: (props: ITaskGanttZoomSliderProps) => JSX.Element;
    /** The grid and the Gantt side by side, for the body. */
    Split: (props: ITaskGanttSplitProps) => JSX.Element;
    /** Draws the cover over the Gantt while the \`overlay\` service has it shown. */
    OverlayLayer: (props: ITaskGanttOverlayLayerProps) => JSX.Element | null;
    /** Covers the chart with the skeleton until it is drawn. */
    SkeletonLayer: (props: ITaskGanttSkeletonLayerProps) => JSX.Element | null;
    /** The markers of the markers module, over the timeline. */
    Markers: ITaskGanttMarkersNamespace;
    /** The scale tooltip of the non-working days module. */
    NonWorkingDays: ITaskGanttNonWorkingDaysNamespace;
    /** The gesture and preview of the task drawing module. */
    TaskDrawing: ITaskGanttTaskDrawingNamespace;
    /** The selection band of the task selection module. */
    TaskSelection: ITaskGanttTaskSelectionNamespace;
    /** The task tooltip module's tooltip, with the parts it is composed of. */
    TaskTooltip: { Root: () => JSX.Element | null } & ITaskGanttTaskTooltipParts;
    /** The links module's dependency tooltip, with the parts it is composed of. */
    Links: { Root: () => JSX.Element | null } & ITaskGanttLinksParts;
    /** The Gantt's parts as plain UI, with no runtime behind them. */
    Ui: ITaskGanttUi;
}

/** The control of the field around it, with the \`Renderer\` its slot draws. */
interface IFormControlParts {
    /** The field's control, chosen by its data type. */
    Renderer: (props: IControlRenderProps) => JSX.Element;
}

/** The form laid out from a Dataverse FormXml, with a Microsoft-compatible form context. */
interface IFormXrmParts {
    /** The FormXml's tabs. */
    Tabs: () => JSX.Element;
    /** One FormXml tab with its columns. */
    Tab: (props: {
        tab: IFormXrmTabFormXmlTab;
        id: string;
        label?: string;
    }) => JSX.Element;
    /** One FormXml section with its cells. */
    Section: (props: IFormXrmSectionProps) => JSX.Element;
    /** One FormXml cell with its control. */
    Cell: (props: {
        cell: IFormXrmTabFormXmlCell;
    }) => JSX.Element;
    /** The control of a FormXml cell. */
    Control: (props: {
        control: IFormXrmTabFormXmlControl;
    }) => JSX.Element;
    /** Binds a FormXml control's attribute to the record's field. */
    Field: (props: IFormXrmFieldProps) => JSX.Element;
    /** The ribbon, saving through the form context. */
    Ribbon: () => JSX.Element;
    /** The form context's notifications with the record's validation messages. */
    Notifications: () => JSX.Element;
}

/** The headers as a Fluent pivot, with the expanded tab's content below. */
interface IFormUiTabsPivotParts {
    /** The strip of headers. */
    Headers: (props: IFormUiTabsPivotHeadersRenderProps) => JSX.Element;
}

/** The tab strip, with the \`Pivot\` its slot draws. */
interface IFormUiTabsParts {
    /** The headers as a Fluent pivot, with the expanded tab's content below. */
    Pivot: ((props: IFormUiTabsPivotProps) => JSX.Element | null) & IFormUiTabsPivotParts;
}

/** The pieces \`Form.Control\`'s slots draw. */
interface IFormUiControlNamespace {
    /** The validation error below the control. */
    Error: (props: IControlErrorRenderProps) => JSX.Element;
}

/** The pieces \`Form.Ribbon\`'s slot draws. */
interface IFormUiRibbonNamespace {
    /** The save button and the unsaved changes warning. */
    CommandBar: (props: IFormRibbonRenderProps) => JSX.Element;
}

/** The form's parts as plain UI, with no record behind them. */
interface IFormUi {
    /** The tab strip, with the \`Pivot\` its slot draws. */
    Tabs: ((props: IFormTabsProps2) => JSX.Element | null) & IFormUiTabsParts;
    /** One tab's content. */
    Tab: (props: IFormTabProps2) => JSX.Element;
    /** A titled group of columns. */
    Section: (props: IFormSectionProps2) => JSX.Element;
    /** A column of cells. */
    Column: (props: IFormColumnProps2) => JSX.Element;
    /** One field with its label. */
    Cell: (props: IFormCellProps2) => JSX.Element;
    /** The pieces \`Form.Control\`'s slots draw. */
    Control: IFormUiControlNamespace;
    /** The pieces \`Form.Ribbon\`'s slot draws. */
    Ribbon: IFormUiRibbonNamespace;
    /** The placeholder shown while the form loads. */
    Skeleton: (props: IFormUiSkeletonProps) => JSX.Element;
}

/** Loads the record through \`onLoad\` and holds the form's parts. */
interface IFormParts {
    /** The tab strip with the expanded tab's content. */
    Tabs: (props: IFormTabsProps) => JSX.Element;
    /** One tab's columns. */
    Tab: (props: IFormTabProps) => JSX.Element;
    /** A titled group of cells. */
    Section: (props: IFormSectionProps) => JSX.Element;
    /** A column of sections inside a tab. */
    Column: (props: IFormColumnProps) => JSX.Element;
    /** Binds what is inside it to a field of the record. */
    Field: (props: IFormFieldProps) => JSX.Element;
    /** A field's cell with its label. */
    Cell: (props: IFormCellProps) => JSX.Element;
    /** The control of the field around it, with the \`Renderer\` its slot draws. */
    Control: ((props: IFormControlProps) => JSX.Element) & IFormControlParts;
    /** The save button and the unsaved changes warning. */
    Ribbon: (props: IFormRibbonProps) => JSX.Element | null;
    /** The messages passed in, then the record's validation messages. */
    Notifications: (props: IFormNotificationsProps) => JSX.Element | null;
    /** The form laid out from a Dataverse FormXml, with a Microsoft-compatible form context. */
    Xrm: { Root: (props: IXrmFormProps) => JSX.Element } & IFormXrmParts;
    /** The form's parts as plain UI, with no record behind them. */
    Ui: IFormUi;
}

/** The header row; \`Header.Start\` and \`Header.End\` are its two sides. */
interface IFormV2SectionHeaderParts {
    /** The start of the header, holding the title. */
    Start: (props: IFormV2SectionHeaderStartProps) => JSX.Element;
    /** The end of the header, such as for buttons. */
    End: (props: IFormV2SectionHeaderEndProps) => JSX.Element;
}

/** The bottom band; \`Footer.Start\` and \`Footer.End\` are its two sides. */
interface IFormV2SectionFooterParts {
    /** The start of the footer. */
    Start: (props: IFormV2SectionFooterStartProps) => JSX.Element;
    /** The end of the footer, such as for buttons. */
    End: (props: IFormV2SectionFooterEndProps) => JSX.Element;
}

/** A group of controls in a card; compose it from its \`Header\`, \`Title\`, \`Body\` and \`Footer\`. */
interface IFormV2SectionParts {
    /** The header row; \`Header.Start\` and \`Header.End\` are its two sides. */
    Header: ((props: IFormV2SectionHeaderProps) => JSX.Element) & IFormV2SectionHeaderParts;
    /** The section's label. */
    Title: (props: IFormV2SectionTitleProps) => JSX.Element;
    /** The controls, laid out by the section's width. */
    Body: (props: IFormV2SectionBodyProps) => JSX.Element;
    /** The bottom band; \`Footer.Start\` and \`Footer.End\` are its two sides. */
    Footer: ((props: IFormV2SectionFooterProps) => JSX.Element) & IFormV2SectionFooterParts;
}

/** The strip of tab headers, with the \`Pivot\` its slot draws. */
interface IFormV2UiTabsParts {
    Pivot: (props: IFormV2TabsRenderProps) => JSX.Element;
}

/** One tab's content, with the \`Box\` its slot draws. */
interface IFormV2UiTabParts {
    Box: (props: IFormV2TabRenderProps) => JSX.Element;
}

/** A section's cells laid out by its width, with the \`Box\` its slot draws. */
interface IFormV2UiSectionBodyParts {
    Box: (props: IFormV2SectionBodyRenderProps) => JSX.Element;
}

/** A section's box: a card that can be hidden. */
interface IFormV2UiSectionParts {
    /** A section's cells laid out by its width, with the \`Box\` its slot draws. */
    Body: ((props: IFormV2SectionBodyProps2) => JSX.Element | null) & IFormV2UiSectionBodyParts;
}

/** The label with its required mark and lock. */
interface IFormV2UiCellLabelParts {
    /** The label's text. */
    Text: (props: IFormV2ControlLabelTextRenderProps) => JSX.Element;
    /** The required mark beside the text. */
    RequiredMark: (props: IFormV2ControlRequiredMarkRenderProps) => JSX.Element;
    /** The lock shown while the field cannot be changed. */
    Lock: (props: IFormV2ControlLabelLockRenderProps) => JSX.Element;
}

/** One field with its label, with the pieces its slots draw. */
interface IFormV2UiCellParts {
    /** The error below the control. */
    Error: (props: IFormV2ControlCellErrorRenderProps) => JSX.Element;
    /** The label with its required mark and lock. */
    Label: ((props: IFormV2UiCellLabelProps) => JSX.Element | null) & IFormV2UiCellLabelParts;
}

/** The placeholder shown while the form loads, with the \`Shimmer\` its slot draws. */
interface IFormV2UiSkeletonParts {
    Shimmer: (props: IFormV2SkeletonShimmerProps) => JSX.Element;
}

/** The parts as plain UI, with no form behind them. */
interface IFormV2Ui {
    /** The strip of tab headers, with the \`Pivot\` its slot draws. */
    Tabs: ((props: IFormV2UiTabsProps) => JSX.Element | null) & IFormV2UiTabsParts;
    /** One tab's content, with the \`Box\` its slot draws. */
    Tab: ((props: IFormV2UiTabProps) => JSX.Element) & IFormV2UiTabParts;
    /** A section's box: a card that can be hidden. */
    Section: ((props: IFormV2UiSectionProps) => JSX.Element) & IFormV2UiSectionParts;
    /** A column of sections. */
    Column: (props: IFormV2ColumnProps2) => JSX.Element | null;
    /** One field with its label, with the pieces its slots draw. */
    Cell: ((props: IFormV2UiCellProps) => JSX.Element | null) & IFormV2UiCellParts;
    /** The placeholder shown while the form loads, with the \`Shimmer\` its slot draws. */
    Skeleton: ((props: IFormV2UiSkeletonProps) => JSX.Element | null) & IFormV2UiSkeletonParts;
}

/** Loads the record through \`onLoad\` and holds every part of the form. */
interface IFormV2Parts {
    /** The tab strip; holds the \`Tab\`s. */
    Tabs: (props: IFormV2TabsAdapterProps) => JSX.Element;
    /** One tab; drawn while closed too, so its parts can be found. */
    Tab: (props: IFormV2TabAdapterProps) => JSX.Element;
    /** A group of controls in a card; compose it from its \`Header\`, \`Title\`, \`Body\` and \`Footer\`. */
    Section: ((props: IFormV2SectionAdapterProps) => JSX.Element) & IFormV2SectionParts;
    /** A column of sections inside a tab. */
    Column: (props: IFormV2ColumnProps) => JSX.Element;
    /** A field with its label. */
    Control: (props: IFormV2ControlAdapterProps) => JSX.Element;
    /** Provides the form's \`notifications\` part and draws its messages. */
    Notifications: (props: IDatasetControlNotificationsNotificationBarProps) => JSX.Element;
    /** The parts as plain UI, with no form behind them. */
    Ui: IFormV2Ui;
}

/** What a pin's popup shows, with the parts it is composed of; each reads the pin's record. */
interface IMapPopupParts {
    /** The default popup, built from the parts below. */
    Renderer: (props: IMapPopupRendererProps) => JSX.Element;
    /** The record's name, with its status beside it. */
    Header: (props: IMapPopupHeaderProps) => JSX.Element;
    /** Holds the fields, one under another. */
    FieldList: (props: IMapPopupFieldListProps) => JSX.Element;
    /** Any column of the record. */
    Field: (props: IMapPopupFieldProps) => JSX.Element | null;
}

/** A Google map without its default controls, with the \`Container\` its slot draws. */
interface IMapGoogleMapsUiMapParts {
    Container: (props: IMapGoogleMapsUiMapGoogleMapRenderProps) => JSX.Element;
}

/** Google's info window drawn as a Fluent callout, with the \`Window\` its slot draws. */
interface IMapGoogleMapsUiPopupParts {
    Window: (props: IMapGoogleMapsMarkersPopupRenderProps) => JSX.Element;
}

/** The Google map as plain UI, with no runtime behind it. */
interface IMapGoogleMapsUi {
    /** A Google map without its default controls, with the \`Container\` its slot draws. */
    Map: ((props: IMapGoogleMapsUiMapGoogleMapProps) => JSX.Element | null) & IMapGoogleMapsUiMapParts;
    /** Google's info window drawn as a Fluent callout, with the \`Window\` its slot draws. */
    Popup: ((props: IMapGoogleMapsUiPopupProps) => JSX.Element | null) & IMapGoogleMapsUiPopupParts;
}

/** A \`Map\` drawn with the Google Maps JavaScript API, with its parts. */
interface IMapGoogleMapsParts {
    /** Draws the map with Google Maps, a pin for each record, and its view; goes inside a \`Map\` with the Google Maps module. */
    Map: () => JSX.Element;
    /** Draws a pin for each record with a position, with its popup. */
    Markers: (props: IMapGoogleMapsMarkersProps) => JSX.Element;
    /** The Google map as plain UI, with no runtime behind it. */
    Ui: IMapGoogleMapsUi;
}

/** A Leaflet map over a tile layer, with the \`Container\` and \`TileLayer\` its slots draw. */
interface IMapLeafletUiMapParts {
    /** The react-leaflet map container. */
    Container: (props: IMapLeafletUiMapLeafletMapRenderProps) => JSX.Element;
    /** The tiles under the pins. */
    TileLayer: (props: IMapLeafletUiMapTileLayerRenderProps) => JSX.Element;
}

/** Leaflet's popup drawn as a Fluent callout, with the \`Window\` its slot draws. */
interface IMapLeafletUiPopupParts {
    Window: (props: IMapLeafletMarkersPopupRenderProps) => JSX.Element;
}

/** The Leaflet map as plain UI, with no runtime behind it. */
interface IMapLeafletUi {
    /** A Leaflet map over a tile layer, with the \`Container\` and \`TileLayer\` its slots draw. */
    Map: ((props: IMapLeafletUiMapLeafletMapProps) => JSX.Element | null) & IMapLeafletUiMapParts;
    /** Leaflet's popup drawn as a Fluent callout, with the \`Window\` its slot draws. */
    Popup: ((props: IMapLeafletUiPopupProps) => JSX.Element | null) & IMapLeafletUiPopupParts;
}

/** A \`Map\` drawn with Leaflet, with its parts. */
interface IMapLeafletParts {
    /** Draws the map with Leaflet, a pin for each record, and its view; goes inside a \`Map\` with the Leaflet module. */
    Map: () => JSX.Element;
    /** Draws a pin for each record with a position, with its popup. */
    Markers: (props: IMapLeafletMarkersProps) => JSX.Element;
    /** The Leaflet map as plain UI, with no runtime behind it. */
    Ui: IMapLeafletUi;
}

/** The Fluent pin both map libraries draw, with the \`Pin\` its slot draws. */
interface IMapUiMarkerParts {
    /** The teardrop of the pin, in a colour. */
    Pin: (props: IMapGoogleMapsMarkersMarkerPinProps) => JSX.Element;
}

/** The band at the bottom, below a divider; \`Footer.Start\` and \`Footer.End\` are its two sides. */
interface IMapUiPopupFooterParts {
    /** The start, such as a status or a hint. */
    Start: (props: ITaskGanttTaskTooltipUiFooterStartProps) => JSX.Element | null;
    /** The end, such as its buttons. */
    End: (props: ITaskGanttTaskTooltipUiFooterEndProps) => JSX.Element | null;
}

/** The pieces a pin's popup is built from besides its adapters. */
interface IMapUiPopupNamespace {
    /** Holds the fields below the header. */
    Body: (props: ICardBodyProps) => JSX.Element;
    /** The band at the bottom, below a divider; \`Footer.Start\` and \`Footer.End\` are its two sides. */
    Footer: ((props: ICardFooterProps) => JSX.Element) & IMapUiPopupFooterParts;
}

/** The map's parts as plain UI, with no map behind them. */
interface IMapUi {
    /** The box the map is drawn in. */
    Container: (props: IMapUiContainerProps) => JSX.Element | null;
    /** The Fluent pin both map libraries draw, with the \`Pin\` its slot draws. */
    Marker: ((props: IMapUiMarkerProps) => JSX.Element | null) & IMapUiMarkerParts;
    /** The pieces a pin's popup is built from besides its adapters. */
    Popup: IMapUiPopupNamespace;
    /** Stands in for a \`DatasetControl\` with a map body while it loads. */
    Skeleton: (props: IMapUiSkeletonProps) => JSX.Element;
}

/** Shows the records of the DatasetControl around it as pins, drawn by its library module. */
interface IMapParts {
    /** What a pin's popup shows, with the parts it is composed of; each reads the pin's record. */
    Popup: ((props: IMapPopupProps) => JSX.Element | null) & IMapPopupParts;
    /** Draws its children once for each record with a position, inside that record's context. */
    Markers: (props: IMapMarkersProps) => JSX.Element;
    /** A \`Map\` drawn with the Google Maps JavaScript API, with its parts. */
    GoogleMaps: { Root: (props: IGoogleMapsProps) => JSX.Element } & IMapGoogleMapsParts;
    /** A \`Map\` drawn with Leaflet, with its parts. */
    Leaflet: { Root: (props: ILeafletProps) => JSX.Element } & IMapLeafletParts;
    /** The map's parts as plain UI, with no map behind them. */
    Ui: IMapUi;
}

/** The host as plain UI, with no runtime behind it. */
interface IRuntimeHostUi {
    /** The box a runtime is drawn in, which its loading overlay covers. */
    Container: (props: IRuntimeHostUiContainerProps) => JSX.Element | null;
    /** The platform's error dialog for the failures of \`execute\`. */
    ErrorDialog: (props: IRuntimeHostExecuteErrorDialogProps) => JSX.Element | null;
    /** The failure drawn in place of the runtime. */
    MountError: (props: IRuntimeMountErrorRenderProps) => JSX.Element;
}

/** One runtime per mount: creates it, drives its lifecycle, shows a failed init with a retry, and makes a new one on remount. */
interface IRuntimeHostParts {
    /** Covers the runtime's box while its loading is shown. */
    LoadingOverlay: (props: IRuntimeHostLoadingOverlayProps) => JSX.Element;
    /** Keeps the failures of \`execute\` until they are dismissed. */
    ExecuteError: (props: IRuntimeHostExecuteErrorProps) => JSX.Element | null;
    /** Provides the runtime's \`notifications\` part and draws its messages. */
    NotificationBar: (props: IDatasetControlNotificationsNotificationBarProps) => JSX.Element;
    /** The host as plain UI, with no runtime behind it. */
    Ui: IRuntimeHostUi;
}

/** The row at the top; \`Header.Start\` and \`Header.End\` are its two sides. */
interface ICardHeaderParts {
    /** The start, holding the title. */
    Start: (props: ICardHeaderStartProps) => JSX.Element | null;
    /** The end, such as its buttons. */
    End: (props: ICardHeaderEndProps) => JSX.Element | null;
}

/** The row at the bottom; \`Footer.Start\` and \`Footer.End\` are its two sides. */
interface ICardFooterParts {
    /** The start, such as a status or a hint. */
    Start: (props: ITaskGanttTaskTooltipUiFooterStartProps) => JSX.Element | null;
    /** The end, such as its buttons. */
    End: (props: ITaskGanttTaskTooltipUiFooterEndProps) => JSX.Element | null;
}

/** A box with the look of a form section, composed of \`Card.Header\`, \`Card.Body\` and \`Card.Footer\`. */
interface ICardParts {
    /** The row at the top; \`Header.Start\` and \`Header.End\` are its two sides. */
    Header: ((props: ICardHeaderProps) => JSX.Element | null) & ICardHeaderParts;
    /** The card's title. */
    Title: (props: ICardTitleProps) => JSX.Element | null;
    /** The card's content. */
    Body: (props: ICardBodyProps) => JSX.Element | null;
    /** The row at the bottom; \`Footer.Start\` and \`Footer.End\` are its two sides. */
    Footer: ((props: ICardFooterProps) => JSX.Element | null) & ICardFooterParts;
}

/** An error on one line with optional details and retry commands. */
interface IErrorMessageBarParts {
    /** The Fluent message bar. */
    Bar: (props: IErrorMessageBarRenderProps) => JSX.Element;
    /** The title, shown whole on hover. */
    Title: (props: IErrorMessageBarTitleRenderProps2) => JSX.Element;
    /** The details and retry commands. */
    Commands: (props: IErrorMessageBarCommandsRenderProps2) => JSX.Element;
}

/** A value with its icon and label, with the \`Icon\` its slot draws. */
interface IFieldValueParts {
    Icon: (props: IFieldValueIconRenderProps) => JSX.Element;
}

/** One option as a tag in its colour, with the \`Tag\` its slot draws. */
interface IFieldOptionSetParts {
    Tag: (props: IFieldOptionSetRenderProps) => JSX.Element;
}

/** When something runs, with how long it runs after it, with the \`Icon\` its slot draws. */
interface IFieldDateRangeParts {
    Icon: (props: ITaskGanttTaskTooltipRendererRangeIconRenderProps) => JSX.Element;
}

/** A bar filled to the progress, with the progress after it, with the \`Bar\` its slot draws. */
interface IFieldProgressParts {
    Bar: (props: ITaskGanttTaskTooltipRendererProgressBarRenderProps) => JSX.Element;
}

interface IFieldNamespace {
    /** Fields one under another. */
    List: (props: IFieldListProps) => JSX.Element | null;
    /** A value with its icon and label, with the \`Icon\` its slot draws. */
    Value: ((props: IFieldValueProps) => JSX.Element | null) & IFieldValueParts;
    /** One option as a tag in its colour, with the \`Tag\` its slot draws. */
    OptionSet: ((props: IFieldOptionSetProps) => JSX.Element | null) & IFieldOptionSetParts;
    /** When something runs, with how long it runs after it, with the \`Icon\` its slot draws. */
    DateRange: ((props: IFieldDateRangeProps) => JSX.Element | null) & IFieldDateRangeParts;
    /** A bar filled to the progress, with the progress after it, with the \`Bar\` its slot draws. */
    Progress: ((props: IFieldProgressProps) => JSX.Element | null) & IFieldProgressParts;
}

/** A notification read in full: its title, its message and what can be done about it. */
interface INotificationCardParts {
    /** The card's title. */
    Title: (props: INotificationCardTitleRenderProps2) => JSX.Element;
    /** The card's message. */
    Message: (props: INotificationCardMessageRenderProps2) => JSX.Element;
    /** One of what can be done about the notification. */
    Action: (props: INotificationCardActionRenderProps2) => JSX.Element;
}

/** The messages as one bar, or folded under one bar when there are several. */
interface INotificationMessageBarParts {
    /** What several messages are drawn in, folded under one bar. */
    Group: (props: INotificationMessageBarGroupRenderProps2) => JSX.Element;
    /** Every bar drawn: the single one, the grouped one and each one listed. */
    MessageBar: (props: INotificationMessageBarRenderProps) => JSX.Element;
    /** A message's text. */
    Message: (props: INotificationMessageBarMessageRenderProps2) => JSX.Element;
    /** The chevron of a group. */
    ToggleButton: (props: INotificationMessageBarToggleButtonRenderProps) => JSX.Element;
    /** The unfolded list of a group. */
    List: (props: IUiCalloutRenderProps) => JSX.Element;
}

declare const Grid: { Root: (props: IGridProps) => JSX.Element } & IGridParts;
declare const DatasetControl: { Root: <TData>(props: IDatasetControlProps<TData>) => JSX.Element } & IDatasetControlParts;
declare const Ribbon: { Root: (props: IRibbonProps) => JSX.Element } & IRibbonParts;
declare const Checklist: { Root: (props: IChecklistProps) => JSX.Element } & IChecklistParts;
declare const TaskGrid: { Root: (props: ITaskGridProps) => JSX.Element } & ITaskGridParts;
declare const TaskGantt: { Root: (props: ITaskGanttProps) => JSX.Element } & ITaskGanttParts;
declare const Form: { Root: (props: IFormProps) => JSX.Element } & IFormParts;
declare const FormV2: { Root: (props: IFormV2Props) => JSX.Element } & IFormV2Parts;
declare const RuntimeHost: { Root: <TRuntime extends IHostedRuntime>(props: IRuntimeHostProps<TRuntime>) => JSX.Element } & IRuntimeHostParts;
declare const Card: { Root: (props: ICardProps) => JSX.Element | null } & ICardParts;
declare const ErrorMessageBar: { Root: (props: IErrorMessageBarProps) => JSX.Element | null } & IErrorMessageBarParts;
declare const Field: IFieldNamespace;
declare const NotificationCard: { Root: (props: INotificationCardProps) => JSX.Element | null } & INotificationCardParts;
declare const NotificationMessageBar: { Root: (props: INotificationMessageBarProps) => JSX.Element | null } & INotificationMessageBarParts;
`

/** What only `import { … } from '@talxis/base-controls'` reaches, never a global. */
export const gridSandboxImportOnlyDeclarations = `const Map: { Root: (props: IMapProps) => JSX.Element } & IMapParts;`
