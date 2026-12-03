import type { IGuideDefinition } from '../../guide'

export const guide: IGuideDefinition = {
    group: 'Controls',
    parent: 'Form',
    title: 'Forms from Dataverse FormXml',
    lead: '`XrmForm` draws the tabs, sections and fields of a Dataverse FormXml and hands your form script a Dataverse-style `formContext`, so scripts written for Dataverse run in your app. No Dataverse is needed: the record here lives in memory.',
    iconName: 'Code',
    imports: "import { XrmForm, IXrmFormContext, createMemoryRecord } from '@talxis/base-controls'",
    knowledge: ['form'],
    usedIn: ['Account form'],
    sections: [
        {
            title: 'A script that shows and requires a field',
            text: 'The script listens to Credit on hold with `addOnChange`. Turn it on to show the Reason field and make it required, then press Save with an empty reason to see the save stopped.',
            example: 'show-and-require',
            suggestions: ['Show a form notification while credit is on hold', 'Lock the phone number while credit is on hold'],
        },
        {
            title: 'A script that checks the save',
            text: 'A handler from `addOnSave` runs before every save and can cancel it with `preventDefault`. This one refuses a website that does not start with https:// and says why in a form notification. Change the website to http://fabrikam.example and press Save.',
            example: 'save-check',
            suggestions: ['Also refuse a phone number without a country code', 'Clear the notification as soon as the website changes'],
        },
    ],
}
