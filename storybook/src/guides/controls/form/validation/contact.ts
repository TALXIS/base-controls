import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

//RequiredLevel 2 is required, 3 is recommended
export const contact = createMemoryRecord({
    columns: [
        { name: 'fullname', displayName: 'Full name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail, metadata: { RequiredLevel: 2 } },
        { name: 'mobilephone', displayName: 'Mobile', dataType: DataTypes.SingleLinePhone },
        { name: 'jobtitle', displayName: 'Job title', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 3 } },
        { name: 'postalcode', displayName: 'Postal code', dataType: DataTypes.SingleLineText, metadata: { MaxLength: 6 } },
    ],
    data: {
        contactid: 'c7e19a52-3d8b-4b6f-8e20-5a9d1f4c6b73',
        fullname: 'Jana Nováková',
        emailaddress1: null,
        mobilephone: '602 123 456',
        jobtitle: null,
        postalcode: '110 00',
    },
    metadata: { PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
})
