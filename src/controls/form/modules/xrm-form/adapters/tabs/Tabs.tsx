import { Tabs as FormTabs } from "../../../../adapters/tabs";
import { Tab } from "../tab";
import { useXrmTabs } from "./useXrmTabs";
import { useXrmFormComponents } from "../root/context";

export const Tabs = () => {
    const tabs = useXrmTabs();
    const selectedTab = tabs.getExpandedTab();
    const components = useXrmFormComponents();

    return <FormTabs components={components.tabs} expandedTab={selectedTab.id} onTabChange={(tabId) => tabs.setExpandedTab(tabId)}>
        {tabs.getVisibleTabs().map(tab => <Tab id={tab.id} key={tab.id} tab={tab} label={tab.getLabel() ?? undefined} />)}
    </FormTabs>
}