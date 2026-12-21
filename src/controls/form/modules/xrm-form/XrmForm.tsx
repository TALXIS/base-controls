import { FormRoot } from "../../Form";
import { FormXmlForm } from './form-xml-form';
import { useEventEmitter, useRerender } from "@core";
import { usePcfContext } from "@pcf";
import React from "react";
import type { IXrmFormComponents, IXrmFormContext, IXrmFormProps } from './interfaces';
import type { IXrmFormContextInternal } from './xrm-context/XrmFormContext';
import { createXrmFormContext } from './xrm-context/XrmFormContext';
import { Notifications } from './adapters/notifications';
import { FormXmlContext, XrmFormContext } from './adapters/root/context';
import { Tabs } from './adapters/tabs';
import { Ribbon } from './adapters/ribbon';
import { IFormApi } from '../../interfaces';
import { IFormApiInternal } from '../../runtime/FormApi';
import { XrmFormComponentsContext } from './adapters/root/context';
import { XrmFormComponents } from "./adapters/root/components";

/** A `Form` laid out from a Dataverse FormXml, with a Microsoft-compatible form context. */
export const XrmFormRoot = (props: IXrmFormProps) => {
    const components = {...XrmFormComponents, ...props.components};
    const [form, setForm] = React.useState<{ xmlModel: FormXmlForm, xrmFormContext: IXrmFormContextInternal } | null>(null);
    const pcfContext = usePcfContext();
    const formXmlRef = React.useRef('');

    const onLoad = async () => {
        //the next form context mounts fresh, so OnLoad fires on it
        setForm(null);
        const result = await props.onLoad();
        formXmlRef.current = result.formXml;
        return result;
    };

    const onFormReady = (api: IFormApi) => {
        const form = (api as IFormApiInternal)._getForm();
        const nextFormXmlModel = new FormXmlForm({ formXml: formXmlRef.current, lcid: pcfContext.userSettings.languageId, form });
        const formContext = createXrmFormContext(nextFormXmlModel);
        setForm({ xmlModel: nextFormXmlModel, xrmFormContext: formContext });
        props.onFormReady?.({ formContext, api });
    }

    return <FormRoot
        onLoad={onLoad}
        enableAutoSave={props.enableAutoSave}
        onAfterSave={props.onAfterSave}
        onBeforeSave={props.onBeforeSave}
        onDirtyStateChanged={props.onDirtyStateChanged}
        onError={props.onError}
        onFieldValueChanged={props.onFieldValueChanged}
        onFormReady={onFormReady}
        onValidationSummaryChanged={props.onValidationSummaryChanged}
    >
        {form && <XrmFormInternal formXmlModel={form.xmlModel} xrmFormContext={form.xrmFormContext} components={components} />}
    </FormRoot>
}

const XrmFormInternal = ({
    formXmlModel,
    xrmFormContext,
    components,
}: {
    formXmlModel: FormXmlForm,
    xrmFormContext: IXrmFormContextInternal,
    components: IXrmFormComponents
}) => {
    const { rerender } = useRerender();

    useEventEmitter(formXmlModel.events, ['onRenderRequested'], rerender);
    React.useEffect(() => {
        xrmFormContext.data.fireOnLoad();
        xrmFormContext.ui.fireOnLoad();
    }, []);

    return <FormXmlContext.Provider value={formXmlModel}>
        <XrmFormContext.Provider value={xrmFormContext}>
            <XrmFormComponentsContext.Provider value={components}>
                <Ribbon />
                <Notifications />
                <Tabs />
            </XrmFormComponentsContext.Provider>
        </XrmFormContext.Provider>
    </FormXmlContext.Provider>
}