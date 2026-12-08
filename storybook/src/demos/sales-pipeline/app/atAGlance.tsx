import dayjs from 'dayjs'
import { Form, GRID_MODULE_PRIORITY, IGrid, IGridModule, ITintStrength } from '@talxis/base-controls'
import { IRecord, Operators, Type } from '@talxis/base-controls/data'
import { Icon, Panel, PanelType } from '@fluentui/react'
import { getCloseDateState, getValueShare, isClosed, isOverdue, isSummaryRow, LOST, WON } from './pipeline'
import type { IFeature } from './features'

/** The value a cell shows, taking grouping into account. */
const getShownValue = (grid: IGrid, record: IRecord, columnName: string) => {
    const grouping = grid.modules.find('grouping')
    const column = grid.services.get('provider').getColumnsMap()[columnName]
    if (column && grouping?.isColumnGrouped(column)) {
        return grouping.isRowGroupedBy(record, columnName) ? record.getValue(grouping.getGroupedValueColumnName(record, columnName)) : undefined
    }
    return isSummaryRow(record) ? undefined : record.getValue(columnName)
}

const CLOSE_DATE_ICONS = { overdue: 'Warning', dueThisWeek: 'Clock' }
const CLOSE_DATE_HUES = { overdue: '#d13438', dueThisWeek: '#c19c00' }
const VALUE_HUE = '#107c10'
//from untinted to strong green by deal size
const VALUE_STRENGTHS: (ITintStrength | undefined)[] = [undefined, 'subtle', 'strong']

/** An icon before overdue and due close dates. */
const statusIcons: IGridModule = {
    name: 'statusIcons',
    onLoad: grid => {
        grid.services.get('cells').hooks.control.add((result, { record, columnName }) => {
            const value = getShownValue(grid, record, columnName)
            const state = columnName === 'closedate' && !isClosed(record) ? getCloseDateState(value) : undefined
            if (state) {
                result.control.parameters.PrefixIcon = { raw: { iconName: CLOSE_DATE_ICONS[state] } }
            }
        })
    },
}

/** Close dates tinted red when overdue and amber when due this week, and Value tinted by deal size. */
const colourRules: IGridModule = {
    name: 'colourRules',
    onLoad: grid => {
        //runs after grouping repaints the rows
        grid.services.get('cells').hooks.theme.add((builder, { record, columnName }) => {
            const value = getShownValue(grid, record, columnName)
            if (value == null || isClosed(record)) {
                return
            }
            const state = columnName === 'closedate' ? getCloseDateState(value) : undefined
            if (state) {
                builder.tint(CLOSE_DATE_HUES[state])
            }
            const strength = columnName === 'value' ? VALUE_STRENGTHS[Math.min(Math.floor(getValueShare(Number(value)) * VALUE_STRENGTHS.length), VALUE_STRENGTHS.length - 1)] : undefined
            if (strength) {
                builder.tint(VALUE_HUE, strength)
            }
        }, GRID_MODULE_PRIORITY.grouping + 1)
    },
}

/** What the colours and icons in Close date mean. */
const headerExtras: IGridModule = {
    name: 'headerExtras',
    onLoad: grid => {
        grid.services.get('columns').headers.hooks.adornments.add((adornments, header) => {
            const legend = LEGENDS[header.getColumn()?.name ?? '']
            if (legend) {
                adornments.push({ key: 'legend', placement: 'suffix', title: legend, onRender: () => <Icon iconName='Info' /> })
            }
        })
    },
}

const LEGENDS: { [columnName: string]: string } = {
    closedate: 'Red when overdue, amber when due this week',
}

/** Commands in the close date of an overdue deal that push it back. */
const overdueActions: IGridModule = {
    name: 'overdueActions',
    onLoad: grid => {
        //room for the commands beside the date
        grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
            columnDefs.find(colDef => colDef.colId === 'closedate')!.initialWidth = 320
        })
        //the field saves the deal while auto-save is on
        const pushBack = (deal: IRecord, days: number) => grid.services.get('fields').get(deal, 'closedate').setValue(dayjs().add(days, 'day').startOf('day').toDate())
        grid.services.get('cells').hooks.commands.add((result, { record, columnName }) => {
            if (columnName !== 'closedate' || !isOverdue(record) || getShownValue(grid, record, columnName) == null) {
                return
            }
            result.commands.push({ key: 'pushWeek', text: 'Push a week', iconName: 'Forward', onExecute: () => { pushBack(record, 7) } })
            result.commands.push({ key: 'pushMonth', text: 'Push a month', iconName: 'Calendar', onExecute: () => { pushBack(record, 30) } })
        })
    },
}

type ICondition = ComponentFramework.PropertyHelper.DataSetApi.ConditionExpression

//the filter writes option set values as strings
const OPEN_DEALS: ICondition[] = [{ attributeName: 'stage', conditionOperator: Operators.NotIn.Value, value: [String(WON), String(LOST)] }]
const today = () => dayjs().format('YYYY-MM-DD')

const QUICK_VIEWS: { [columnName: string]: { key: string; text: string; iconName: string; conditions: ICondition[] }[] } = {
    closedate: [
        { key: 'overdue', text: 'Overdue', iconName: 'Warning', conditions: [...OPEN_DEALS, { attributeName: 'closedate', conditionOperator: Operators.OnOrBefore.Value, value: dayjs().subtract(1, 'day').format('YYYY-MM-DD') }] },
        { key: 'dueThisWeek', text: 'Due this week', iconName: 'Clock', conditions: [...OPEN_DEALS, { attributeName: 'closedate', conditionOperator: Operators.OnOrAfter.Value, value: today() }, { attributeName: 'closedate', conditionOperator: Operators.OnOrBefore.Value, value: dayjs().add(7, 'day').format('YYYY-MM-DD') }] },
    ],
    value: [
        { key: 'bigDeals', text: 'Deals over $25,000', iconName: 'Money', conditions: [{ attributeName: 'value', conditionOperator: Operators.GreaterThan.Value, value: '25000' }] },
    ],
}

/** A Quick views section in the menus of Close date and Value, each view a ready-made filter. */
const quickViews: IGridModule = {
    name: 'quickViews',
    onLoad: grid => {
        const provider = grid.services.get('provider')
        const show = (conditions: ICondition[] | null) => {
            provider.setFiltering(conditions ? { filterOperator: Type.And.Value, conditions } : null)
            provider.refresh()
        }
        grid.services.get('columns').headers.hooks.menuSections.add((sections, header) => {
            const views = QUICK_VIEWS[header.getColumn()?.name ?? '']
            if (!views) {
                return
            }
            sections.push({
                key: 'quickViews',
                title: 'Quick views',
                commands: [
                    ...views.map(view => ({ key: view.key, text: view.text, iconName: view.iconName, onExecute: () => show(view.conditions) })),
                    { key: 'showAll', text: 'Show all deals', iconName: 'ClearFilter', onExecute: () => show(null) },
                ],
            })
        }, GRID_MODULE_PRIORITY.aggregation + 1)
    },
}

const FORM_SECTIONS = [
    { label: 'Deal', columnNames: ['name', 'owner', 'stage'] },
    { label: 'Money', columnNames: ['value', 'discount', 'probability', 'recurring'] },
    { label: 'Timing', columnNames: ['closedate', 'nextstep'] },
]

/** The deal in a form, saved from its ribbon. */
const DealForm = (props: { deal: IRecord }) => {
    return <Form.Root key={props.deal.getRecordId()} onLoad={async () => ({ record: props.deal })}>
        <Form.Ribbon />
        {/* why the CRM refused the last save */}
        <Form.Notifications />
        {FORM_SECTIONS.map(section => <Form.Section key={section.label} label={section.label} layout={{ lg: 2 }} cellLabelPosition='Top'>
            {section.columnNames.map(columnName => <Form.Field key={columnName} name={columnName}>
                <Form.Cell>
                    <Form.Control />
                </Form.Cell>
            </Form.Field>)}
        </Form.Section>)}
    </Form.Root>
}

const DealPanel = (props: { deal?: IRecord; onDismiss: () => void }) => <Panel isOpen={!!props.deal} headerText={props.deal?.getValue('name')} type={PanelType.medium} isLightDismiss onDismiss={props.onDismiss}>
    {props.deal && <DealForm key={props.deal.getRecordId()} deal={props.deal} />}
</Panel>

/** The Deal link and an Open in a form command beside every deal's name, both opening the deal in a panel. */
const createOpenInForm = (onOpenDeal: (deal: IRecord) => void): IGridModule => ({
    name: 'openInForm',
    onLoad: grid => {
        grid.services.get('columns').hooks.columnDefinitions.add(columnDefs => {
            const name = columnDefs.find(colDef => colDef.colId === 'name')!
            name.context = { ...name.context, isPrimary: true }
        })
        grid.services.get('cells').hooks.commands.add((result, { record, columnName }) => {
            if (columnName !== 'name' || isSummaryRow(record)) {
                return
            }
            result.commands.push({ key: 'openInForm', text: 'Open in a form', iconOnly: true, iconName: 'OpenPane', onExecute: () => grid.openRecord({ record, reference: record.getNamedReference(), columnName }) })
        })
        //a handled request is not passed on to the provider
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            onOpenDeal(request.record)
        })
    },
})

export const AT_A_GLANCE: { [feature: string]: IFeature } = {
    statusIcons: () => ({ modules: [statusIcons] }),
    colourRules: () => ({ modules: [colourRules] }),
    headerExtras: () => ({ modules: [headerExtras] }),
    overdueActions: () => ({ modules: [overdueActions] }),
    quickViews: () => ({ modules: [quickViews] }),
    dealForm: ({ openedDeal, onOpenDeal }) => ({
        modules: [createOpenInForm(onOpenDeal)],
        frame: { overlays: [<DealPanel key='dealPanel' deal={openedDeal} onDismiss={() => onOpenDeal(undefined)} />] },
    }),
}
