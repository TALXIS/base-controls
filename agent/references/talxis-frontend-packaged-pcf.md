# Set up the ready-made Grid, VirtualDataset and Portal View

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers the bindings of the shipped dataset PCFs: properties, columns, views, translations, and where they stand in FormXml and in a view.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

The library's grid ships as finished PCF controls. You set them up with bindings and compile nothing. What no binding does, a script in a web resource does: `talxis-frontend-packaged-pcf-script.md`. Settings written for the old controls: `talxis-frontend-upgrade-packaged-pcf.md`. A PCF of your own: `talxis-frontend-pcf-dataset.md`.

| | Grid | VirtualDataset | Portal View |
|---|---|---|---|
| Name in XML | `talxis_TALXIS.PCF.Grid` | `talxis_TALXIS.PCF.VirtualDataset` | none of its own: part of the TALXIS Portal |
| Placed on | A subgrid, or a table's view | An empty text column on a form | Every list and subgrid of the Portal |
| Records | The view that is open there (**bound**) | Its own `Views` property: FetchXML or JSON records (**virtual**) | The view that is open there (**bound**) |
| View switcher, search, command bar | Power Apps draws them | The control draws them | The Portal draws them |
| The setup is in | One property for each setting | JSON for each view | One property for each setting |

## A grid on a subgrid

Repairs under a customer: editing, groups by status, the price added up, a renamed column, and a script. This stands in the form's XML, in `<controlDescriptions>` directly under `<form>`; `forControl` is the `uniqueid` of the subgrid's `<control>`:

```xml
<controlDescriptions>
  <controlDescription forControl="{0F6E7A52-3A4B-4C8E-9B1D-2A7C5D9E1F30}">
    <customControl id="{E7A81278-8635-4D9E-8D4D-59480B391C5B}">
      <parameters />
    </customControl>
    <customControl formFactor="0" name="talxis_TALXIS.PCF.Grid">
      <parameters>
        <data-set name="Dataset">
          <ViewId>{5C1E9D34-7B62-4F0A-8E15-6D3B2A9C4E71}</ViewId>
          <TargetEntityType>contoso_repair</TargetEntityType>
          <IsUserView>false</IsUserView>
          <EnableViewPicker>false</EnableViewPicker>
          <RelationshipName>contoso_account_contoso_repair_accountid</RelationshipName>
          <FilteredViewIds>{5C1E9D34-7B62-4F0A-8E15-6D3B2A9C4E71}</FilteredViewIds>
        </data-set>
        <data-set name="CommandRecords">
          <ViewId>{A84D0C17-2E5F-4B39-91C6-7F0E3D8B5A22}</ViewId>
          <TargetEntityType>contoso_repair</TargetEntityType>
          <IsUserView>false</IsUserView>
          <EnableViewPicker>false</EnableViewPicker>
        </data-set>
        <EnableEditing type="Enum" static="true">true</EnableEditing>
        <EnableOptionSetColors type="Enum" static="true">true</EnableOptionSetColors>
        <DefaultExpandedGroupLevel type="Whole.None" static="true">0</DefaultExpandedGroupLevel>
        <Columns type="Multiple" static="true">[{"name":"contoso_status","grouping":{"isGrouped":true}},{"name":"contoso_price","aggregation":{"aggregationFunction":"sum"}},{"name":"contoso_duedate","displayName":"Promised by"}]</Columns>
        <ClientApiWebresourceName type="SingleLine.Text" static="true">contoso_repairs.js</ClientApiWebresourceName>
        <ClientApiFunctionName type="SingleLine.Text" static="true">Contoso.Repairs.onLoad</ClientApiFunctionName>
      </parameters>
    </customControl>
    <!-- the same customControl twice more, with formFactor="1" and formFactor="2" -->
  </controlDescription>
</controlDescriptions>
```

- **One `<customControl>` for each form factor**, `0`, `1` and `2`, with the same content. A change in only one of them shows on some devices only.
- **A setting is an element named after the property**, with `static="true"` and the property's type: `<RowHeight type="Whole.None" static="true">48</RowHeight>`. Types are in the table below. JSON stands as text; write `&` and `<` in it as `&amp;` and `&lt;`.
- **Leave out what you do not set.** The property keeps its default.
- **`CommandRecords`** is a view of the same table **without filters**. The host's commands reach rows through it that are not on its own page, in groups for example. `txc workspace control attach` does not write it; add it by hand.
- After a change publish, and load the page twice: a browser that had it open keeps the old settings for one more load.

`txc workspace control attach` writes this block for a subgrid. It takes the property names and the data-sets from the manifest it is given, so read "Which version a setup is written for" first.

## A grid on a table's list

The settings of a view stand in the saved query's own XML, `Entities/<table>/SavedQueries/{…}.xml`, inside `<layoutxml>`: one `<controlDescriptions>` in `<grid>`, after the `<row>`. The attach command does not write this one.

```xml
<layoutxml>
  <grid name="resultset" jump="contoso_name" select="1" icon="1" preview="1">
    <row name="result" id="contoso_repairid">
      <cell name="contoso_name" width="200" />
      <cell name="contoso_status" width="120" />
      <cell name="contoso_price" width="120" />
    </row>
    <controlDescriptions>
      <controlDescription>
        <customControl formFactor="0" name="talxis_TALXIS.PCF.Grid">
          <parameters>
            <data-set name="Dataset">
              <ViewId>00000000-0000-0000-0000-000000000000</ViewId>
            </data-set>
            <data-set name="CommandRecords">
              <TargetEntityType>contoso_repair</TargetEntityType>
              <ViewId>{A84D0C17-2E5F-4B39-91C6-7F0E3D8B5A22}</ViewId>
            </data-set>
            <EnableEditing type="Enum" static="true">true</EnableEditing>
            <Columns type="Multiple" static="true">[{"name":"contoso_price","aggregation":{"aggregationFunction":"sum"}}]</Columns>
            <ClientApiWebresourceName type="SingleLine.Text" static="true">contoso_repairs.js</ClientApiWebresourceName>
            <ClientApiFunctionName type="SingleLine.Text" static="true">Contoso.Repairs.onLoad</ClientApiFunctionName>
          </parameters>
        </customControl>
        <!-- the same customControl twice more, with formFactor="1" and formFactor="2" -->
      </controlDescription>
    </controlDescriptions>
  </grid>
</layoutxml>
```

- The settings have the same names, types and form as on a subgrid.
- **`Dataset`** has the all-zero `ViewId`, which stands for the view that is open.
- **`CommandRecords`** is a view of the table **without filters**, as on a subgrid. Without it the grid still draws, edits and groups, but Power Apps does not see the selection of a record that is not on the host's own first page (50 records unless the user changed it), in a group for example: *Edit*, *Activate*, *Deactivate*, *Assign* and *Share* are missing from the command bar.
- To use the grid for every view of a table, make it the table's default control: the same `<controlDescriptions>`, in `CustomControlDefaultConfigs` of the table's XML.

## Which version a setup is written for

This file describes version 2. The names in the XML tell:

| | Version 2 | The older control |
|---|---|---|
| Data-sets of a Grid | `Dataset`, `CommandRecords` | `Grid`, `RibbonGroupingDataset` |
| Properties of a Grid | also `GridColumns`, `Translations`, `EntityMetadata`, `EnableEditColumns` | none of these |
| VirtualDataset | `Views` | `Data`, `Columns` |

**A new app that may get either one:** apart from the names above both take the same properties, and `displayName`, `isHidden`, `grouping` and `aggregation` in `Columns` mean the same. Set `EnableAutoSave` and `SelectableRows`, whose defaults differ (off and `single` in the older one), and switch `EnableGrouping` and `EnableAggregation` on when `Columns` groups or totals. A script works with one of them only.

The package `TALXIS.Controls.Grid.Package` on nuget.org still holds the older control. `txc workspace control attach --package TALXIS.Controls.Grid.Package` therefore writes the older setup, also over a version 2 block, whose `Dataset` it turns into `Grid`. Until a version 2 package is published there, write the block by hand as above, or give the command the manifest of the version 2 control:

```
txc workspace control attach --output "<solution project>" --entity contoso_account --form-id <form id> --target-control repairs --package "<path to the version 2 ControlManifest.xml>" --control-name talxis_TALXIS.PCF.Grid --param EnableEditing=true
```

VirtualDataset has no package on nuget.org: write its setup and tell the user that they have to get the control.

## Do a common thing

| To | Set |
|---|---|
| Rename a column in this grid only | `Columns`: `[{ "name": "contoso_duedate", "displayName": "Promised by" }]` |
| Group by a column from the start | `Columns`: `"grouping": { "isGrouped": true }` on it, and `DefaultExpandedGroupLevel` `0` to open the groups |
| Show a total | `Columns`: `"aggregation": { "aggregationFunction": "sum" }` on it. Also `avg`, `min`, `max`, `count`, `countcolumn`. It counts the whole view with the user's filters, not only the page |
| Let users group and total by themselves | `EnableGrouping`, `EnableAggregation` |
| Hide a column that a script needs | `Columns`: `"isHidden": true` |
| Add a column the view does not have | `Columns`: an entry with its `name`. If the table has it, it is loaded too |
| Set the order | `Columns`: `"order": 0`, `1`, … on every column. The place in the array does not count |
| Pin a column, centre its values | `GridColumns`: `[{ "colId": "contoso_name", "pinned": "left" }, { "colId": "contoso_price", "context": { "alignment": "center" } }]` |
| Edit with one click | `GridColumns`: `"context": { "oneClickEdit": true }` |
| Edit a cell with a PCF | `GridColumns`: `"context": { "control": { "editor": { "name": "talxis_TALXIS.PCF.ColorPicker" } } }`; `renderer` for the cell while it is not edited |
| Put buttons of the ribbon into the rows | `InlineRibbonButtonIds` |
| Lock rows, colour rows, check values, add buttons of your own | A script |

## Set up the grid

Every setting of the grid, as a property of a bound control and as a key of `control.parameters` in a view of a VirtualDataset. A script changes the second one on both. An Enum holds `true` or `false` unless the last column says otherwise.

| Property | Type | `control.parameters` | Unset | |
|---|---|---|---|---|
| `EnableEditing` | Enum | `enableEditing` | off | |
| `EnableAutoSave` | Enum | `enableAutoSave` | **on** | Saves a record as soon as a cell changes |
| `SelectableRows` | Enum | `selectableRows` | **`multiple`** | `none`, `single`, `multiple` |
| `EnableSorting`, `EnableFiltering` | Enum | `enableSorting`, `enableFiltering` | on | |
| `EnableNavigation` | Enum | `enableNavigation` | on | Links open the record; with editing off a double click does too |
| `EnableOptionSetColors` | Enum | `enableOptionSetColors` | off | Choices in their colours |
| `EnableZebra` | Enum | `enableZebra` | on | |
| `RowHeight` | Whole.None | `rowHeight` | `42` | |
| `EnableGrouping` | Enum | `grouping`: `{}` | off | *Group by* in the column menu. Columns grouped in `Columns` are grouped either way |
| `DefaultExpandedGroupLevel` | Whole.None | `grouping.defaultExpandedLevel` | `-1` | `-1` all closed, `0` the first level open, `1` the first two |
| `EnableGroupedColumnsPinning` | Enum | `grouping.pinGroupedColumns` | on | |
| `EnableAggregation` | Enum | `aggregation`: `{}` | off | *Totals* in the column menu |
| `EnableCellRangeSelection` | Enum | `cellRangeSelection`: `{}` | off | |
| `EnableFillHandle` | Enum | `cellRangeSelection`: `{ "handle": { "mode": "fill" } }` | off | Turns ranges on too; shows only with editing |
| `EnableClipboard` | Enum | `clipboard`: `{}` | off | |
| `GridColumns` | Multiple | `colDefs` | | How columns are drawn |
| `InlineRibbonButtonIds` | SingleLine.Text | `inlineRibbon`: `{ "commandButtonIds": [] }` | none | Bound only. Ids separated by commas |
| `LicenseKey` | Multiple | `licenseKey` | the control's own | AG Grid key. An expired one replaces the control's own and draws a watermark |

There is no `enableGrouping` or `enableAggregation` in `control.parameters`. A key that does not exist is ignored without a message.

The rest is not about the grid itself. In a view of a VirtualDataset it has the place in the third column:

| Property | Type | In a view | Unset | |
|---|---|---|---|---|
| `Columns` | Multiple | `columns` | the view's columns | |
| `GroupingType` | Enum | `grouping.type` | `nested` | `nested`: a level for each column; `flat`: one level for each combination |
| `EnablePagination`, `EnablePageSizeSwitcher`, `EnableRecordCount` | Enum | the same in `parameters`, in camelCase | on | All three off: no footer |
| `EnableEditColumns` | Enum | `parameters.enableEditColumns` | off | For subgrids; a table's list has the host's own column editor |
| `EntityMetadata` | Multiple | same property | | JSON laid over the table's metadata |
| `Translations` | Multiple | same property | | See "Translate" |
| `Height` | SingleLine.Text | same property | as its rows, up to 15; a table's list fills the page | `500px`, or `100%` to fill the section, which needs a tab with *Expand to full tab* |
| `ClientApiWebresourceName`, `ClientApiFunctionName` | SingleLine.Text | same properties | no script | The function needs the web resource |

**Row buttons.** `InlineRibbonButtonIds` takes the `commandButtonId`s of the host's ribbon, such as `Mscrm.SubGrid.contoso_repair.Edit` on a subgrid and `Mscrm.HomepageGrid.contoso_repair.Edit` on a list. List both for a view shown in both places; unknown ids are skipped. The buttons appear in the row that is hovered, focused or selected, in a column named `inlineRibbon`, 160 wide; widen it with `GridColumns`: `[{ "colId": "inlineRibbon", "headerName": "", "width": 360 }]`.

How an edit is saved, and what the server computes: `talxis-frontend-pcf-dataset.md`, "How an edit is saved" and "What the host, the server and the control each do".

## Change the columns

A column has two descriptions. A setting in the wrong one does nothing.

| | `Columns` / a view's `columns` | `GridColumns` / `colDefs` |
|---|---|---|
| Says | What the column **is** | How the grid **draws** it |
| Matched by | `name` | `colId`, which is the column's `name` |
| A new entry | Adds the column, at the end unless it has an `order` | Is ignored |
| Holds | `displayName`, `dataType`, `isHidden`, `isPrimary`, `isVirtual`, `isPersistent`, `visualSizeFactor` (width), `order`, `disableSorting`, `grouping`, `aggregation`, `metadata` | AG Grid's own `pinned`, `autoHeight`, `suppressMovable`, …, and `context` |

- `metadata` describes the column's rules, such as `"RequiredLevel": 2` (required), `"IsValidForUpdate": false` (read-only), `OptionSet`, `MinValue`, `MaxLength`: `talxis-frontend-records.md`, "Define a column".
- `context`: `alignment` (`left`, `center`, `right`), `oneClickEdit`, `control`. In `control`, `parameters` go to the cell and its editor, `renderer` and `editor` to one of them: `{ "renderer": { "parameters": { "PrefixIcon": { "raw": { "iconName": "Phone" } } } } }`.
- **A column of a related table** is named `<link-entity alias>.<column>`. The alias is in the view's FetchXML.
- **A column that is not in Dataverse** needs `"isVirtual": true` and a `dataType`, and `"metadata": { "IsValidForUpdate": false }` unless it can be edited. A script gives it its values. Data types: `talxis-frontend-records.md`, "What each data type holds".

## A VirtualDataset on a form

It sits on a text column of the form's table that stays empty; make one for it, such as `contoso_repairlist`. The attach command refuses columns, so choose the control in the form designer or write it by hand. The column's control on the form, with a `uniqueid`:

```xml
<control id="contoso_repairlist" classid="{4273EDBD-AC1D-40d3-9FB2-095C621B552D}" datafieldname="contoso_repairlist" uniqueid="{3B7C2E90-5D14-4A6F-9C83-1E0D7F42B6A5}" />
```

In `<controlDescriptions>` directly under `<form>`:

```xml
<controlDescription forControl="{3B7C2E90-5D14-4A6F-9C83-1E0D7F42B6A5}">
  <customControl id="{4273EDBD-AC1D-40d3-9FB2-095C621B552D}">
    <parameters><datafieldname>contoso_repairlist</datafieldname></parameters>
  </customControl>
  <customControl formFactor="0" name="talxis_TALXIS.PCF.VirtualDataset">
    <parameters>
      <bindingField>contoso_repairlist</bindingField>
      <DataProvider type="Enum" static="true">FetchXml</DataProvider>
      <Views type="Multiple" static="true">[…]</Views>
      <Height type="SingleLine.Text" static="true">500px</Height>
    </parameters>
  </customControl>
  <!-- the same customControl twice more, with formFactor="1" and formFactor="2" -->
</controlDescription>
```

- `bindingField` names the column, so it has no `static`. `DataProvider` is `Memory` or `FetchXml`, one for all views.
- The control does not know the open record: its lists show the whole table until a script filters them (`talxis-frontend-packaged-pcf-script.md`, "Show only the records of the open form").

### Write its views

`Views` is an array with one entry for each list the user can switch to:

```json
[{
  "id": "open",
  "name": "Open repairs",
  "group": { "id": "repairs", "name": "Repairs" },
  "dataSource": "<fetch count='50'><entity name='contoso_repair'><attribute name='contoso_name'/><attribute name='contoso_price'/><filter><condition attribute='contoso_status' operator='eq' value='1'/></filter></entity></fetch>",
  "columns": [{ "name": "contoso_name" }, { "name": "contoso_price", "displayName": "{{ displayName }} (CZK)", "aggregation": { "aggregationFunction": "sum" } }],
  "control": { "name": "grid", "parameters": { "enableEditing": true, "enableAutoSave": false, "grouping": {} } },
  "parameters": { "enableViewSwitcher": true, "enableEditColumns": true }
}]
```

| Key | |
|---|---|
| `id` | Unique. What the user changed is kept under it; a new `id` starts afresh |
| `name`, `group` | Shown in the view switcher |
| `dataSource` | FetchXML as a string, or an array of records for `Memory`. The page size is the FetchXML's `count`. With `savedqueryid` on `<fetch>` the saved view's layout gives the columns |
| `columns` | Without a saved view **only the columns listed here show**; the FetchXML's other ones load hidden. For `Memory` each needs `name`, `displayName` and `dataType` |
| `control.parameters` | The grid, by the table above |
| `parameters` | The parts around it: `enableViewSwitcher` and `enableEditColumns` are **off** when unset; `enableQuickFind`, `enableCommandBar`, `enablePagination`, `enablePageSizeSwitcher`, `enableRecordCount` are **on** |
| `data` | Anything, for your script: `datasetControl.getView().data` |

- For `Memory` the property `EntityMetadata` has to hold at least `{ "PrimaryIdAttribute": "id" }`. `QuickFindColumns` in it lists the columns the search reads.
- With `enableAutoSave` `false`, *Save* and *Discard changes* appear in the control's bar.
- *Edit columns* offers every column named in any of the views, also hidden ones.

## Translate

`Translations` holds your texts by language id. `{{t 'key'}}` puts one in; `{{ field }}` puts in what the column or the metadata says itself:

```json
{
  "views.open": { "1033": "Open repairs", "1029": "Otevřené opravy" },
  "columns.price": { "1033": "{{ displayName }} incl. VAT", "1029": "{{ displayName }} s DPH" }
}
```

```json
[{ "name": "contoso_price", "displayName": "{{t 'columns.price'}}" }]
```

- `{{t}}` works in a view's `name` and `group.name`, in everything in `columns`, and in `EntityMetadata`; `{{ field }}` in the last two. Neither works in `GridColumns`/`colDefs`, `dataSource` and `data`: set a header as `displayName` in the column, not as `headerName`.
- The text is the one in the user's language, else `1033`, else the first. An unknown key shows as the key.
- A choice is matched by its value: `{ "OptionSet": [{ "Value": 1, "Label": "{{t 'status.open'}}" }] }`.
- The control's own words, such as *Filter by*, come with the control.

## In the TALXIS Portal

The Portal draws its own View wherever a list or subgrid is, and reads the same properties: from the view's `<customControl>`, then, on a form, from the subgrid's. The later one wins. It also knows:

| Property | |
|---|---|
| `DisplayCommandBar`, `EnableViewPicker`, `EnableQuickFind` | The parts around the grid |
| `EnableUserQueries` | The user's own views |
| `ViewId`, `ViewIds` | The view to open, and the ones to offer |
| `RecordsPerPage` | Page size |
| `RelationshipName` | Filters a related subgrid by the form's record |

## When it does not behave

- **The placeholder rows never go away.** The script did not call `setConfig` (`talxis-frontend-packaged-pcf-script.md`).
- **An error about `ClientApiWebresourceName`.** The function is set and the web resource is not.
- **A setting does nothing.** It is in the wrong description (see "Change the columns"), or misspelt.
- **`{{t '…'}}` shows as written.** It stands where markers do not work.
- **No row buttons.** The ids are of the other place, the ribbon hides the button for that record, or the row is not hovered.
- **A host command is missing, says nothing is selected or acts on too few rows.** `CommandRecords` is missing, or its view has filters. Commands take at most 1,000 records.
- **The grid is one row high.** `Height` is `100%` in a normal section. Empty it or set pixels.
- ***Save the record to see this data.*** The form's record is new.
- **A new setting does not show.** It is not published, only one form factor has it, or the browser still has the old one: load twice.
