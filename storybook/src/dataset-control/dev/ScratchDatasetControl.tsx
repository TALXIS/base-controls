import React from 'react'
import {
    ClientSideGrid, createRowSelectionModule, createSortingModule, DatasetControl, IDatasetControl,
    IRibbonCommand, PcfContextProvider, useDataProvider, DatasetControlUiViewSwitcherComponents,
    DatasetControlUiEditColumnsColumnComponents, IDatasetControlUiViewSwitcherRenderProps,
} from '@talxis/base-controls'
import { loadDeals } from '../dealViews'

interface IScratchDatasetControlProps {
    /** Whether the parts' slots are replaced, to see the overrides take effect. */
    overrideSlots?: boolean
}

const ThrowingPart = () => {
    throw new Error('A part failed to render.')
}

//slow to load, and different for no, one and several selected records
const ScratchRibbon = () => {
    const provider = useDataProvider()
    const onLoad = async (): Promise<IRibbonCommand[]> => {
        await new Promise(resolve => setTimeout(resolve, 400))
        const count = provider.getSelectedRecordIds().length
        const commands: IRibbonCommand[] = []
        if (count === 1) {
            commands.push({ id: 'open', label: 'Open', icon: { name: 'OpenInNewWindow' }, onExecute: () => new Promise(resolve => setTimeout(resolve, 1500)) })
        }
        if (count > 0) {
            commands.push({ id: 'fail', label: `Fail on ${count}`, icon: { name: 'Error' }, onExecute: () => Promise.reject(new Error('The command failed.')) })
        }
        return commands
    }
    return <DatasetControl.Ribbon enableRefresh onLoad={onLoad} />
}

const ViewSwitcherWithCommand = (props: IDatasetControlUiViewSwitcherRenderProps) => DatasetControlUiViewSwitcherComponents.onRender({
    ...props,
    groups: [...props.groups, { key: 'manage', commands: [{ key: 'manage', text: 'Manage views', iconName: 'Settings' }] }],
})

/**
 * The scratch harness for `DatasetControl` over a deals provider with three views. Edit this file to try
 * things against the control.
 */
export const ScratchDatasetControl = (props: IScratchDatasetControlProps) => {
    const [mountKey, setMountKey] = React.useState(0)
    const [isThrowing, setIsThrowing] = React.useState(false)
    const failNextLoadRef = React.useRef(false)
    const modules = React.useMemo(() => [
        createRowSelectionModule({ mode: 'multiple' }),
        createSortingModule(),
    ], [])

    //parked on window so the control can be poked at from the browser console
    const onSetup = (control: IDatasetControl) => {
        Object.assign(window, { datasetControl: control })
        if (props.overrideSlots) {
            control.parts.observe('notifications', notifications => notifications.add({ text: 'Deals sync nightly.', level: 'INFO' }))
        }
    }

    const onLoad = async () => {
        if (failNextLoadRef.current) {
            failNextLoadRef.current = false
            await new Promise(resolve => setTimeout(resolve, 600))
            throw new Error('The deals could not be loaded.')
        }
        const store = await loadDeals(1284)
        store.provider.getPaging().setPageSize(50)
        return store
    }

    return <PcfContextProvider>
        <button onClick={() => setMountKey(key => key + 1)}>Remount</button>
        <button onClick={() => failNextLoadRef.current = true}>Fail next load</button>
        <button onClick={() => setIsThrowing(true)}>Throw while rendering</button>
        <DatasetControl key={mountKey} stateKey='scratch-deals' onLoad={onLoad} onSetup={onSetup} height="640px">
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher components={props.overrideSlots ? { onRender: switcherProps => <ViewSwitcherWithCommand {...switcherProps} /> } : undefined} />
                </DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <ScratchRibbon />
                    <DatasetControl.EditColumns
                        components={props.overrideSlots ? {
                            columnList: {
                                column: {
                                    onRenderCommands: commandsProps => DatasetControlUiEditColumnsColumnComponents.onRenderCommands({ ...commandsProps, commands: [{ key: 'info', text: 'Info', iconName: 'Info', iconOnly: true }, ...commandsProps.commands] }),
                                },
                            },
                        } : undefined} />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            {isThrowing && <ThrowingPart />}
            <DatasetControl.Body>
                <ClientSideGrid stateKey='grid' modules={modules} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.Start>
                    <DatasetControl.PageSizeSwitcher />
                </DatasetControl.Footer.Start>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl>
    </PcfContextProvider>
}
