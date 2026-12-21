import React from "react";
import { IFormXmlModel } from "../../form-xml-form";
import type { IXrmFormComponents, IXrmFormContext } from "../../interfaces";
import { XrmFormComponents } from "./components";

export const FormXmlContext = React.createContext<IFormXmlModel | null>(null);
export const XrmFormContext = React.createContext<IXrmFormContext | null>(null);

FormXmlContext.displayName = "FormXmlContext";
XrmFormContext.displayName = "XrmFormContext";

export const useFormXmlModel = () => {
    const context = React.useContext(FormXmlContext);
    if (!context) {
        throw new Error(`This component must be rendered within ${FormXmlContext.displayName}.Provider.`);
    }
    return context;
}

export const useXrmFormContext = () => {
    const context = React.useContext(XrmFormContext);
    if (!context) {
        throw new Error(`This component must be rendered within ${XrmFormContext.displayName}.Provider.`);
    }
    return context;
}

export const XrmFormComponentsContext = React.createContext<IXrmFormComponents>(XrmFormComponents);

export const useXrmFormComponents = (): IXrmFormComponents => {
    return React.useContext(XrmFormComponentsContext);
};
