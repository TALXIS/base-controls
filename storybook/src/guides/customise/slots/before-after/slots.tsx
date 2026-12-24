import React from 'react'
import { DatasetControl, Field, getTintColors, IGridCellRendererComponents, IRibbonComponents, IUiMenuButtonRenderProps, Ribbon, useGridField, useTheme } from '@talxis/frontend'
import { Pivot, PivotItem } from '@fluentui/react'

/** Change it: the default command bar, handed its commands without their texts. */
export const ICONS_ONLY: IRibbonComponents = {
    commandBar: {
        onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(command => ({ ...command, iconOnly: true }))} />,
    },
}

/** Wrap it: the default name, with a badge in front. */
export const OWNER_CELL: IGridCellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
            <Badge />
            {defaultRender(props)}
        </div>,
    },
}

/** Leave it out: a slot that returns nothing draws nothing. */
export const PREVIOUS_AND_NEXT: React.ComponentProps<typeof DatasetControl.Pagination>['components'] = {
    onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : <DatasetControl.Ui.Pagination.Button {...props} />,
}

/** Replace it: a bar in place of the number. */
export const CHANCE_CELL: IGridCellRendererComponents = { columnControl: { onRender: () => <Chance /> } }

/** Replace it: tabs in place of the menu, over the same views. */
export const VIEWS_AS_TABS: React.ComponentProps<typeof DatasetControl.ViewSwitcher>['components'] = { onRender: props => <ViewTabs {...props} /> }

const Badge = () => {
    const name = useGridField()?.getFormattedValue() ?? ''
    const theme = useTheme()
    const { background, text } = getTintColors(theme.palette.themePrimary, theme, 'strong')
    return <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, width: 28, height: 28, marginLeft: 8, borderRadius: '50%', fontSize: 11, fontWeight: 600, background, color: text }}>
        {name.split(' ').map(part => part[0]).join('')}
    </span>
}

const Chance = () => {
    const percent = Number(useGridField()?.getValue() ?? 0)
    const { semanticColors } = useTheme()
    return <div style={{ alignSelf: 'center', padding: '0 9px' }}>
        <Field.Progress percent={percent} text={`${percent}%`} color={percent === 100 ? semanticColors.successIcon : undefined} />
    </div>
}

const ViewTabs = (props: IUiMenuButtonRenderProps) => {
    const views = props.groups.flatMap(group => group.commands)
    return <Pivot
        overflowBehavior='menu'
        selectedKey={props.selectedKey ?? null}
        onLinkClick={item => views.find(view => view.key === item?.props.itemKey)?.onExecute?.()}>
        {views.map(view => <PivotItem key={view.key} itemKey={view.key} headerText={view.text} />)}
    </Pivot>
}
