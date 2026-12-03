import React from 'react'
import { GridExampleRunner } from '../../../grid/GridExampleRunner'
import type { IGridExampleFile } from '../../../grid/GridLivePreview'
import { SYNC_MESSAGE_FILE, withDealList } from '../dealListFiles'

const FLUENT_V9_CODE = `import { createLocalStorageUserQueriesModule, DatasetControl } from '@talxis/base-controls'
import { loadDeals } from './deals'
import { DealsRibbon, failNextLoad } from './DealsRibbon'
import { V9 } from './v9'
import { RecordDataGrid } from './RecordDataGrid'
import { showSyncMessage } from './syncMessage'

//fails once after the ribbon's Fail the next load
const onLoad = async () => {
    if (failNextLoad.current) {
        failNextLoad.current = false
        await new Promise(resolve => setTimeout(resolve, 600))
        throw new Error('The deals service is not reachable.')
    }
    return loadDeals()
}

const userViews = createLocalStorageUserQueriesModule({ storageKey: 'docs.fluentV9DealViews' })

const GridExample = () => <DatasetControl modules={[userViews]} onLoad={onLoad} onSetup={showSyncMessage} height='560px' components={V9.control}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            {/* save a view of your own, then open Manage views to see its drawer in v9 */}
            <DatasetControl.ViewSwitcher components={V9.viewSwitcher}>
                <DatasetControl.UserQueries components={V9.userQueries} />
            </DatasetControl.ViewSwitcher>
            <DealsRibbon />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.EditColumns components={V9.editColumns} />
            <DatasetControl.QuickFind components={V9.quickFind} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    {/* with Break the connection, both messages fold under a summary */}
    <DatasetControl.Notifications components={V9.notifications} />
    <DatasetControl.Body>
        {/* search for something no deal has to see the empty state */}
        <DatasetControl.EmptyState components={V9.emptyState}>
            <RecordDataGrid />
        </DatasetControl.EmptyState>
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher components={V9.pageSizeSwitcher} />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination components={V9.pagination} />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl>
`

const DEALS_RIBBON_FILE: IGridExampleFile = {
    name: 'DealsRibbon.tsx',
    code: `import { DatasetControl, IRibbonCommand, useDataProvider, useDatasetControl } from '@talxis/base-controls'
import { V9 } from './v9'

const WON_STAGE = 4

/** Set by *Fail the next load*, read by the control's onLoad. */
export const failNextLoad = { current: false }

export const DealsRibbon = () => {
    const provider = useDataProvider()
    const control = useDatasetControl()

    const onLoad = async (): Promise<IRibbonCommand[]> => {
        const selectedIds = provider.getSelectedRecordIds()
        const commands: IRibbonCommand[] = [
            { id: 'breakConnection', label: 'Break the connection', icon: { name: 'PlugDisconnected' }, onExecute: () => provider.setError(true, 'The deals service is not reachable.') },
            { id: 'failNextLoad', label: 'Fail the next load', icon: { name: 'Warning' }, onExecute: async () => { failNextLoad.current = true; await control.reload() } },
        ]
        if (selectedIds.length > 0) {
            //an unsaved change brings up Save and Discard changes
            commands.push({ id: 'markWon', label: \`Mark \${selectedIds.length} as won\`, icon: { name: 'Trophy2' }, onExecute: () => selectedIds.forEach(id => provider.getRecordsMap()[id].setValue('stage', WON_STAGE)) })
        }
        return commands
    }

    return <DatasetControl.Ribbon enableSave enableDiscard enableRefresh onLoad={onLoad} components={V9.ribbon} />
}
`,
}

const RECORD_DATA_GRID_FILE: IGridExampleFile = {
    name: 'RecordDataGrid.tsx',
    code: `import { useDataProviderEvents } from '@talxis/base-controls'
import { DataTypes, IRecord } from '@talxis/client-libraries'
import { createTableColumn, DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, Input, tokens } from '@fluentui/react-components'

const TEXT_TYPES = [DataTypes.SingleLineText, DataTypes.Multiple]

/** The provider's records in its visible columns, sorted and selected through the provider. */
export const RecordDataGrid = (props: { editable?: boolean }) => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordsSelected', 'onRecordColumnValueChanged'])
    const columns = provider.getColumns().filter(column => !column.isHidden && !column.isVirtual).sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    const tableColumns = columns.map(column => createTableColumn({
        columnId: column.name,
        renderHeaderCell: () => column.displayName,
        renderCell: (record: IRecord) => props.editable && TEXT_TYPES.includes(column.dataType as any)
            //a click in the field edits it without selecting the row
            ? <Input appearance='underline' size='small' style={{ width: '100%' }} value={record.getValue(column.name) ?? ''} onClick={event => event.stopPropagation()} onKeyDown={event => event.stopPropagation()} onChange={(_, data) => record.setValue(column.name, data.value)} />
            : record.getFormattedValue(column.name),
        //a compare of two parameters makes v9 offer sorting
        compare: (_a: IRecord, _b: IRecord) => 0,
    }))
    const [sorting] = provider.getSorting()

    const sort = async (columnId: string, direction: 'ascending' | 'descending') => {
        provider.setSorting([{ name: columnId, sortDirection: direction === 'ascending' ? 0 : 1 }])
        await provider.refresh()
    }

    return <div style={{ height: '100%', overflow: 'auto' }}>
        <DataGrid
            items={provider.getRecords()}
            columns={tableColumns}
            getRowId={(record: IRecord) => record.getRecordId()}
            sortable
            sortState={sorting ? { sortColumn: sorting.name, sortDirection: sorting.sortDirection === 0 ? 'ascending' : 'descending' } : undefined}
            onSortChange={(_, state) => sort(\`\${state.sortColumn}\`, state.sortDirection)}
            selectionMode='multiselect'
            selectedItems={new Set(provider.getSelectedRecordIds())}
            onSelectionChange={(_, data) => provider.setSelectedRecordIds([...data.selectedItems] as string[])}>
            <DataGridHeader style={{ position: 'sticky', top: 0, zIndex: 1, background: tokens.colorNeutralBackground1 }}>
                <DataGridRow>
                    {({ renderHeaderCell }) => <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>}
                </DataGridRow>
            </DataGridHeader>
            <DataGridBody>
                {({ item, rowId }) => <DataGridRow key={rowId}>
                    {({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}
                </DataGridRow>}
            </DataGridBody>
        </DataGrid>
    </div>
}
`,
}

const V9_FILE: IGridExampleFile = {
    name: 'v9.tsx',
    code: `import {
    ErrorMessageBar, IDatasetControlComponents, IDatasetControlUiEmptyStateComponents, IDatasetControlUiPageSizeSwitcherComponents, IDatasetControlUiPaginationComponents,
    IDatasetControlUiQuickFindComponents, IEditColumnsComponents, IErrorMessageBarComponents, INotificationMessageBarComponents, IRibbonComponents, IRuntimeMountErrorComponents,
    IUiCalloutRenderProps, IUiCommand, IUiCommandGroup, IUiMenuButtonRenderProps, IUserQueriesComponents, IViewSwitcherComponents, useTheme,
} from '@talxis/base-controls'
import { Icon } from '@fluentui/react'
import {
    Button, Caption1, DrawerBody, DrawerFooter, DrawerHeader, DrawerHeaderTitle, FluentProvider, Input, Menu, MenuButton, MenuDivider, MenuGroup,
    MenuGroupHeader, MenuItem, MenuList, MenuPopover, MenuTrigger, MessageBar, MessageBarActions, MessageBarBody, MessageBarTitle, OverlayDrawer,
    Overflow, OverflowItem, Popover, PopoverSurface, Subtitle2, Tag, Toolbar, ToolbarButton, Tooltip, useIsOverflowItemVisible, useOverflowMenu, webDarkTheme, webLightTheme,
} from '@fluentui/react-components'
import {
    ArrowClockwiseRegular, ArrowLeftRegular, ArrowNextRegular, ArrowPreviousRegular, ArrowRightRegular, ArrowUndoRegular, CheckmarkRegular, ChevronDownRegular, ChevronUpRegular, ColumnEditRegular, CopyRegular,
    DeleteRegular, DismissRegular, SaveEditRegular, SaveRegular, SettingsRegular, DocumentSearchRegular, InfoRegular, MoreHorizontalRegular, PlugDisconnectedRegular, SearchRegular, TrophyRegular, WarningRegular,
} from '@fluentui/react-icons'
import { RecordDataGrid } from './RecordDataGrid'

//the parts name their icons the Fluent v8 way
const ICONS: { [iconName: string]: JSX.Element } = {
    Refresh: <ArrowClockwiseRegular />,
    Back: <ArrowLeftRegular />,
    Forward: <ArrowRightRegular />,
    Undo: <ArrowUndoRegular />,
    Copy: <CopyRegular />,
    Clear: <DismissRegular />,
    Cancel: <DismissRegular />,
    Info: <InfoRegular />,
    Trophy2: <TrophyRegular />,
    PlugDisconnected: <PlugDisconnectedRegular />,
    Warning: <WarningRegular />,
    Save: <SaveRegular />,
    SaveAs: <SaveEditRegular />,
    Settings: <SettingsRegular />,
    Delete: <DeleteRegular />,
    ColumnOptions: <ColumnEditRegular />,
}

const toIcon = (iconName?: string) => iconName ? ICONS[iconName] ?? <Icon iconName={iconName} /> : undefined

const withTooltip = (content: string | undefined, element: JSX.Element, key?: string) => content ? <Tooltip key={key} content={content} relationship='label'>{element}</Tooltip> : element

const OverflowMenuItem = (props: { command: IUiCommand }) => {
    const isVisible = useIsOverflowItemVisible(props.command.key)
    if (isVisible || !props.command.onExecute) {
        return null
    }
    return <MenuItem icon={toIcon(props.command.iconName)} disabled={props.command.disabled} onClick={event => props.command.onExecute!({ shiftKey: event.shiftKey })}>{props.command.text}</MenuItem>
}

//the commands that no longer fit, under a "more" button
const OverflowMenu = (props: { commands: IUiCommand[] }) => {
    const { ref, isOverflowing } = useOverflowMenu()
    if (!isOverflowing) {
        return null
    }
    return <Menu>
        <MenuTrigger disableButtonEnhancement>
            <ToolbarButton ref={ref} icon={<MoreHorizontalRegular />} aria-label='More commands' style={{ flexShrink: 0, minWidth: 32 }} />
        </MenuTrigger>
        <MenuPopover>
            <MenuList>{props.commands.map(command => <OverflowMenuItem key={command.key} command={command} />)}</MenuList>
        </MenuPopover>
    </Menu>
}

const ToolbarItem = (props: { command: IUiCommand }) => {
    const { command } = props
    if (!command.onExecute) {
        return <Caption1 style={{ padding: '0 8px', alignSelf: 'center' }}>{command.text}</Caption1>
    }
    const button = <ToolbarButton icon={toIcon(command.iconName)} disabled={command.disabled} onClick={event => command.onExecute!({ shiftKey: event.shiftKey })}>{command.iconOnly ? undefined : command.text}</ToolbarButton>
    //an icon-only command names itself through its tooltip
    return command.iconOnly ? <Tooltip content={command.title ?? command.text} relationship='label'>{button}</Tooltip> : button
}

/** Commands as a v9 toolbar that overflows into a menu. */
const CommandToolbar = (props: { commands: IUiCommand[], className?: string, align?: 'start' | 'end', fixed?: boolean }) => {
    if (props.commands.length === 0) {
        return null
    }
    //a few commands in a box sized to its content have nothing to overflow into
    if (props.fixed) {
        return <Toolbar size='small'>{props.commands.map(command => <ToolbarItem key={command.key} command={command} />)}</Toolbar>
    }
    return <Overflow>
        <Toolbar size='small' className={props.className} style={{ width: '100%', minWidth: 0, overflow: 'hidden', flexWrap: 'nowrap', justifyContent: props.align === 'end' ? 'flex-end' : undefined }}>
            {props.commands.map(command => <OverflowItem key={command.key} id={command.key}>
                <span style={{ flexShrink: 0, whiteSpace: 'nowrap' }}><ToolbarItem command={command} /></span>
            </OverflowItem>)}
            <OverflowMenu commands={props.commands} />
        </Toolbar>
    </Overflow>
}

//a titled group scrolls on its own; untitled ones follow a divider
const renderGroups = (groups: IUiCommandGroup[], selectedKey?: string) => groups.filter(group => group.commands.length > 0).map((group, index) => {
    const items = group.commands.map(command => <MenuItem key={command.key} icon={command.checked || command.key === selectedKey ? <CheckmarkRegular /> : toIcon(command.iconName)} disabled={command.disabled} onClick={() => command.onExecute?.()}>{command.text}</MenuItem>)
    if (group.title === undefined) {
        return <React.Fragment key={group.key}>{index > 0 && <MenuDivider />}{items}</React.Fragment>
    }
    return <MenuGroup key={group.key}>
        <MenuGroupHeader>{group.title}</MenuGroupHeader>
        <div style={{ maxHeight: 216, overflowY: 'auto' }}>{items}</div>
    </MenuGroup>
})

/** A button with a menu, such as the view switcher, as a Fluent v9 menu button. */
const MenuFromButton = (props: IUiMenuButtonRenderProps) => <Menu onOpenChange={(_, data) => data.open && props.onMenuOpen?.()}>
    <MenuTrigger disableButtonEnhancement>
        <MenuButton appearance='subtle' disabled={props.disabled} title={props.title}>{props.text}</MenuButton>
    </MenuTrigger>
    <MenuPopover>
        <MenuList>{renderGroups(props.groups, props.selectedKey)}</MenuList>
    </MenuPopover>
</Menu>

//an element, a ref to one, or a point on the page
const toPopoverTarget = (anchor: IUiCalloutRenderProps['anchor']) => {
    if (anchor instanceof HTMLElement) {
        return anchor
    }
    if ('current' in anchor) {
        return anchor.current
    }
    return { getBoundingClientRect: () => new DOMRect(anchor.left, anchor.top, 0, 0) }
}

const INTENTS = { ERROR: 'error', WARNING: 'warning', INFO: 'info', SUCCESS: 'success' } as const

//the bar of one message, the summary of several, and each message unfolded under it
const notifications: Partial<INotificationMessageBarComponents> = {
    onRenderMessageBar: props => <MessageBar intent={INTENTS[props.level]} style={props.variant === 'child' ? undefined : { margin: '0 8px 8px' }}>
        <MessageBarBody>{props.children}</MessageBarBody>
        {(props.actions || props.onDismiss) && <MessageBarActions containerAction={props.onDismiss && <Button appearance='transparent' size='small' icon={<DismissRegular />} aria-label='Close' onClick={props.onDismiss} />}>
            {props.actions}
        </MessageBarActions>}
    </MessageBar>,
    //a click anywhere on the summary unfolds the messages
    onRenderToggleButton: props => <Button appearance='transparent' size='small' icon={props.isUnfolded ? <ChevronUpRegular /> : <ChevronDownRegular />} aria-label='Show the messages' />,
    //a list under the summary in place of a callout
    onRenderList: props => <div style={{ display: 'grid', gap: 4, margin: '0 8px 8px' }}>{props.children}</div>,
}

/** A panel as a v9 drawer. */
const PanelDrawer = (props: { title: string, children?: React.ReactNode, footer: React.ReactNode, onDismiss: () => void, keepOpenOnEscape?: boolean, fill?: boolean }) => <OverlayDrawer open position='end' size='medium' onOpenChange={(_, data) => !data.open && !(props.keepOpenOnEscape && data.type === 'escapeKeyDown') && props.onDismiss()}>
    <DrawerHeader>
        <DrawerHeaderTitle action={<Button appearance='subtle' icon={<DismissRegular />} aria-label='Close' onClick={props.onDismiss} />}>{props.title}</DrawerHeaderTitle>
    </DrawerHeader>
    <DrawerBody style={props.fill ? { display: 'flex', flexDirection: 'column', padding: 0 } : undefined}>{props.children}</DrawerBody>
    <DrawerFooter>{props.footer}</DrawerFooter>
</OverlayDrawer>

//a failed load of the ribbon or the column editor
const errorBar: Partial<IErrorMessageBarComponents> = {
    onRender: props => <MessageBar intent='error' style={{ margin: 8 }}>
        <MessageBarBody>{props.children}</MessageBarBody>
        <MessageBarActions>{props.actions}</MessageBarActions>
    </MessageBar>,
    onRenderTitle: props => withTooltip(props.text, <MessageBarTitle>{props.text}</MessageBarTitle>),
    onRenderCommands: props => <CommandToolbar commands={props.commands} fixed />,
}

//a failed mount of the control or the ribbon, as the same bar
const mountError: Partial<IRuntimeMountErrorComponents> = {
    onRender: props => <ErrorMessageBar title={props.title} details={props.details} onRetry={props.onRetry} onOpenDetails={props.onOpenDetails && (() => props.onOpenDetails!())} components={errorBar} />,
}

//v9 copies the provider's class onto its popups
const V9Container = (props: JSX.IntrinsicElements['div']) => {
    const isLight = !useTheme().isInverted
    return <FluentProvider theme={isLight ? webLightTheme : webDarkTheme} style={{ display: 'contents' }}>
        <div {...props} />
    </FluentProvider>
}

const control: IDatasetControlComponents = {
    container: { onRender: props => <V9Container {...props} /> },
    mountError,
}

const viewSwitcher: IViewSwitcherComponents = {
    onRender: props => <MenuFromButton {...props} />,
}

const ribbon: IRibbonComponents = {
    commandBar: { onRender: props => <CommandToolbar commands={props.commands} className={props.className} align={props.align} /> },
    mountError,
}

const quickFind: Partial<IDatasetControlUiQuickFindComponents> = {
    onRenderTextField: props => <Input
        className={props.className}
        style={{ width: '100%' }}
        value={props.text}
        placeholder={props.placeholder}
        disabled={props.disabled}
        autoFocus={props.autoFocus}
        onClick={props.onClick}
        onBlur={props.onBlur}
        onKeyDown={event => event.key === 'Enter' && props.onSearch()}
        onChange={(_, data) => props.onTextChange(data.value)}
        contentAfter={<>
            {props.onClear && <Button size='small' appearance='transparent' icon={<DismissRegular />} aria-label='Clear' onClick={props.onClear} />}
            <Button size='small' appearance='transparent' icon={<SearchRegular />} aria-label='Search' onClick={props.onSearch} />
        </>} />,
    compact: {
        onRender: props => withTooltip(props.text, <Button appearance='subtle' icon={<SearchRegular />} aria-label={props.text} disabled={props.disabled} onClick={props.onExpand} />),
    },
    callout: {
        onRender: props => <Popover open positioning={{ target: toPopoverTarget(props.anchor), position: 'below', align: 'start' }} onOpenChange={(_, data) => !data.open && props.onDismiss?.()}>
            <PopoverSurface style={{ maxWidth: 300, display: 'grid', gap: 8 }}>{props.children}</PopoverSurface>
        </Popover>,
        likeWarning: {
            onRender: props => <MessageBar intent='warning'><MessageBarBody>{props.children}</MessageBarBody></MessageBar>,
            //the bar draws its own icon
            onRenderIcon: () => null,
        },
        columnList: {
            onRender: props => <div {...props} style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }} />,
            onRenderDescription: props => <Caption1 style={{ flexBasis: '100%' }}>{props.start} <b>{props.operator}</b> {props.end}</Caption1>,
            onRenderColumn: props => <Tag size='extra-small' appearance='brand' shape='circular'>{props.text}</Tag>,
        },
    },
}

const editColumns: IEditColumnsComponents = {
    button: {
        onRender: props => withTooltip(props.isCompact ? props.text : undefined, <Button appearance='subtle' icon={toIcon(props.iconName)} aria-label={props.text} disabled={props.disabled} onClick={props.onClick}>{props.isCompact ? undefined : props.text}</Button>),
    },
    panel: {
        //Escape would drop the edit without asking
        onRender: props => <PanelDrawer {...props} keepOpenOnEscape />,
        onRenderCommands: props => <CommandToolbar commands={props.commands} className={props.className} />,
        footer: {
            onRenderSaveButton: props => <Button appearance='primary' disabled={props.disabled} onClick={props.onSave}>{props.text}</Button>,
            onRenderCancelButton: props => <Button onClick={props.onCancel}>{props.text}</Button>,
        },
    },
    errorMessage: errorBar,
}

const emptyState: Partial<IDatasetControlUiEmptyStateComponents> = {
    onRenderIcon: () => <DocumentSearchRegular fontSize={48} />,
    onRenderText: props => <Subtitle2>{props.text}</Subtitle2>,
}

const PAGE_ICONS = { first: <ArrowPreviousRegular />, previous: <ArrowLeftRegular />, next: <ArrowRightRegular />, last: <ArrowNextRegular /> }

const pagination: Partial<IDatasetControlUiPaginationComponents> = {
    onRenderButton: props => withTooltip(props.title, <Button appearance='subtle' icon={PAGE_ICONS[props.target]} aria-label={props.title} disabled={props.disabled} onClick={props.onMove} />),
    pageNumberField: {
        onRender: props => <Input
            className={props.className}
            style={{ width: 48 }}
            value={props.text}
            aria-label={props.ariaLabel}
            disabled={props.disabled}
            onChange={(_, data) => props.onTextChange(data.value)}
            onBlur={props.onCommit}
            onKeyDown={event => event.key === 'Enter' ? props.onCommit() : event.key === 'Escape' && props.onCancel()} />,
    },
}

const pageSizeSwitcher: Partial<IDatasetControlUiPageSizeSwitcherComponents> = {
    onRender: props => <MenuFromButton {...props} />,
}

//the Manage views panel and the control inside it
const userQueries: IUserQueriesComponents = {
    manageViewsPanel: {
        onRender: props => <PanelDrawer {...props} fill />,
        onRenderCloseButton: props => <Button onClick={props.onClose}>{props.text}</Button>,
    },
    manageViews: {
        datasetControl: {
            ...control,
            ribbon,
            quickFind,
            pagination,
            //the body's slot draws v9's DataGrid in place of the grid
            body: { onRender: ({ children, ...props }) => <div {...props}><RecordDataGrid editable /></div> },
        },
    },
}

/** The pieces of every part, drawn with Fluent UI v9. */
export const V9 = { control, viewSwitcher, ribbon, quickFind, editColumns, notifications, emptyState, pagination, pageSizeSwitcher, userQueries }
`,
}

//no grid draws the deals for the Data tab to follow
export const FluentV9Example = () => <GridExampleRunner seedCode={withDealList(FLUENT_V9_CODE, DEALS_RIBBON_FILE, SYNC_MESSAGE_FILE, RECORD_DATA_GRID_FILE, V9_FILE)} tabs={['preview', 'code']} />
