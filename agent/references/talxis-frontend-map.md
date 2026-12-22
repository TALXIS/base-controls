# Map

> **Needed because:** the CLI has no documentation of the `@talxis/frontend` library; this file covers `Map`: records as pins, their popups, tiles, Google Maps, and a map library of your own.
> **Remove when:** the CLI's `txc docs` serves the library's guide for the version a project uses (TOOLING-BACKLOG T38).

`Map` shows the records of the `DatasetControl` around it as pins; a click on a pin opens a popup about that record. How the records are loaded, searched and paged is in `talxis-frontend-dataset-control.md` and `talxis-frontend-data.md`.

## Show records on a map

```tsx
import React from 'react'
import ReactDOM from 'react-dom'
import 'leaflet/dist/leaflet.css'
import { Text } from '@fluentui/react'
import { App, DatasetControl, Map, useMap, useMapRecord, useMapRecords } from '@talxis/frontend'
import { DataTypes, MemoryDataProvider } from '@talxis/frontend/data'
import type { IColumn } from '@talxis/frontend/data'

const OFFICES = [
  { officeid: 'o1', name: 'Prague', status: 1, desks: 120, lat: 50.0755, lng: 14.4378 },
  { officeid: 'o2', name: 'Vienna', status: 1, desks: 80, lat: 48.2082, lng: 16.3738 },
  { officeid: 'o3', name: 'Berlin', status: 2, desks: 45, lat: 52.52, lng: 13.405 },
  { officeid: 'o4', name: 'Warsaw', status: 2, desks: 60, lat: null, lng: null },
]

const STATUSES = [{ Value: 1, Label: 'Open', Color: '#107c10' }, { Value: 2, Label: 'Planned', Color: '#c19c00' }]

const COLUMNS: IColumn[] = [
  { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
  { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
  { name: 'desks', displayName: 'Desks', dataType: DataTypes.WholeNone },
  //loaded for the pins, kept out of the popup
  { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
  { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

const loadOffices = async () => ({
  provider: new MemoryDataProvider({
    dataSource: OFFICES,
    columns: COLUMNS,
    metadata: { PrimaryIdAttribute: 'officeid', PrimaryNameAttribute: 'name', LogicalName: 'office', QuickFindColumns: ['name'] },
  }),
})

const StatusPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
  //an option set's value is a string
  const status = Number(useMapRecord().getValue('status'))
  return <Map.Ui.Marker.Pin {...props} color={STATUSES.find(option => option.Value === status)?.Color} />
}

const OfficePopup = () => <>
  <Map.Popup.Header statusColumnName='status' />
  <Map.Ui.Popup.Body>
    <Map.Popup.FieldList>
      <Map.Popup.Field columnName='desks' iconName='People' />
    </Map.Popup.FieldList>
  </Map.Ui.Popup.Body>
</>

const MissingPositions = () => {
  const missing = useMap().provider.getRecords().length - useMapRecords().length
  return missing > 0 ? <Text variant='small'>{`Without a position: ${missing}`}</Text> : null
}

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }
const COMPONENTS: React.ComponentProps<typeof Map.Leaflet.Root>['components'] = {
  marker: {
    pin: { onRenderPin: props => <StatusPin {...props} /> },
    popup: { onRender: () => <OfficePopup /> },
  },
}

const Offices = () => <DatasetControl.Root onLoad={loadOffices}>
  <DatasetControl.Header>
    <DatasetControl.Header.End><DatasetControl.QuickFind /></DatasetControl.Header.End>
  </DatasetControl.Header>
  <DatasetControl.Body>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='480px' components={COMPONENTS}>
      <MissingPositions />
    </Map.Leaflet.Root>
  </DatasetControl.Body>
</DatasetControl.Root>

ReactDOM.render(<App><Offices /></App>, document.getElementById('root'))
```

- **`leaflet/dist/leaflet.css` is yours to import**, once. Without it the tiles lie in strips.
- `fieldMapping` is required; the map does not look for coordinates itself. Values are decimal degrees, a number or its text with a decimal point: `'50,07'` is read as 50.
- **A record without a position gets no pin and no message.** Say so yourself, as `MissingPositions` does. What you put inside the map is drawn under it.
- The map draws the records of the loaded page. Give the provider no `pageSize` when all should show, or draw the paging parts of `DatasetControl`.
- The columns of the position must be among the loaded columns, also in every view; mark them `isHidden`.
- The import hides JavaScript's own `Map` in the file. Import it as `Map as BcMap` where you also need `new Map()`.

## Choose the map library

| | `Map.Leaflet.Root` | `Map.GoogleMaps.Root` |
|---|---|---|
| Key | None | `apiKey`, from your Google Cloud project; read it from the app's configuration, never from the code |
| Also | `leaflet/dist/leaflet.css` | `mapId` of that project. Without one Google's `DEMO_MAP_ID` is used, for development only |
| Tiles | OpenStreetMap; others with `tileUrl` and `attribution` | Google's |
| Dark theme | Tiles stay light until you give dark ones | Follows the theme |

```tsx
import { DatasetControl, Map } from '@talxis/frontend'

export const OfficesOnGoogle = (props: { apiKey: string; mapId: string }) => <DatasetControl.Root onLoad={loadOffices}>
  <Map.GoogleMaps.Root fieldMapping={FIELD_MAPPING} apiKey={props.apiKey} mapId={props.mapId} height='480px' />
</DatasetControl.Root>
```

Everything else is the same on both, `components` included. The Google API loads once a page, with the first key.

OpenStreetMap's public tiles are for light use. For an app many people open, take a tile service you have an agreement with. `attribution` is the credit it asks for, as HTML:

```tsx
import { DatasetControl, Map } from '@talxis/frontend'

export const OfficesOnOwnTiles = () => <DatasetControl.Root onLoad={loadOffices}>
  <Map.Leaflet.Root
    fieldMapping={FIELD_MAPPING}
    height='480px'
    tileUrl='https://tiles.example.com/{z}/{x}/{y}.png'
    attribution='&copy; Example Tiles'
  />
</DatasetControl.Root>
```

A strict content security policy must allow the tile host as an image source. A change of `tileUrl`, `attribution`, `apiKey` or `mapId` builds the map again.

## Set the height

- `height='480px'` works anywhere.
- To fill the page, leave `height` out of the map and give `DatasetControl.Root` `height='100%'` inside a parent that has a height (`talxis-frontend-design.md`, "Fill the window").
- Without either the map is 200 px high.

While records load for the first time, `DatasetControl` shows a grid-shaped skeleton. For one shaped like a map: `components={{ skeleton: { onRender: props => <Map.Ui.Skeleton {...props} /> } }}` on `DatasetControl.Root`.

## Where the map looks

It shows all pins after every load, search, filter and refresh; one pin is shown at zoom 15. The place the user had moved to is lost with it, so do not refresh needlessly.

**When the first load has no pin to show, the map asks `https://get.geojs.io` for the rough place of the user's IP address** and goes there; when that fails it stays on Czechia. There is no switch for it. If your users' addresses must not go there, draw the map only once there are records, or block the address in your content security policy.

Move it yourself through the library's own map:

```tsx
import { DefaultButton, Stack } from '@fluentui/react'
import { useMap, useMapModule, useMapRecords } from '@talxis/frontend'
import type { ILeaflet } from '@talxis/frontend'

//drawn inside Map.Leaflet.Root
export const OfficeButtons = () => {
  const map = useMap()
  const leaflet = useMapModule('library') as ILeaflet
  const flyTo = (latitude: number, longitude: number) => leaflet.getInstance()?.flyTo([latitude, longitude], 12)
  return <Stack horizontal wrap tokens={{ childrenGap: 8, padding: '8px 0 0' }}>
    {useMapRecords().map(record => {
      const { latitude, longitude } = map.getPoint(record)!
      return <DefaultButton key={record.getRecordId()} text={record.getFormattedValue('name') ?? ''} onClick={() => flyTo(latitude, longitude)} />
    })}
    <DefaultButton text='Show all' onClick={() => map.viewport.fit()} />
  </Stack>
}
```

On Google the instance is a `google.maps.Map`: cast to `IGoogleMaps` and call `panTo` and `setZoom`. `IGoogleMaps` also has `openPopup(recordId)` and `closePopup()`. TypeScript needs `@types/leaflet` or `@types/google.maps` in your app for these.

## Change what a popup shows

The default popup is the record's name with every visible column that has a value. To choose, compose it from parts, as `OfficePopup` above:

| Part | Props |
|---|---|
| `Map.Popup.Header` | `statusColumnName`: an option set shown as a tag beside the name |
| `Map.Popup.FieldList`, `Map.Popup.Field` | `columnName`, `iconName`: the formatted value under the column's name; nothing when empty |
| `Map.Ui.Popup.Body`, `Map.Ui.Popup.Footer` (`.Start`, `.End`) | The padding, and a band with a line above it for buttons |
| `Field.Value`, `Field.Progress`, `Field.DateRange` | Values you work out yourself (`talxis-frontend-own-control.md`, "Building blocks") |

`useMapRecord()` is the pin's record, in the pin and in its popup. Anything may be drawn there; colours from `useTheme()`, numbers from `usePcfContext().formatting`. A year in a number column shows as *1,958* in `Map.Popup.Field`; use `<Field.Value label='Since'>{record.getValue('since')}</Field.Value>`.

**Select records from their popups** and act on them in the ribbon. Pins and popups are not redrawn when the selection or a value changes; `useDataProviderEvents` does it:

```tsx
import { Link } from '@fluentui/react'
import { Map, useDataProviderEvents, useMapRecord, useTheme } from '@talxis/frontend'

const useOffice = () => {
  const id = useMapRecord().getRecordId()
  const provider = useDataProviderEvents(['onRecordsSelected'])
  const selected = provider.getSelectedRecordIds()
  const isSelected = selected.includes(id)
  return { isSelected, toggle: () => provider.setSelectedRecordIds(isSelected ? selected.filter(other => other !== id) : [...selected, id]) }
}

export const SelectablePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
  const theme = useTheme()
  return <Map.Ui.Marker.Pin {...props} color={useOffice().isSelected ? theme.palette.themeDark : undefined} />
}

export const SelectablePopup = () => {
  const { isSelected, toggle } = useOffice()
  return <>
    <Map.Popup.Header />
    <Map.Ui.Popup.Footer>
      <Map.Ui.Popup.Footer.End><Link onClick={toggle}>{isSelected ? 'Deselect' : 'Select'}</Link></Map.Ui.Popup.Footer.End>
    </Map.Ui.Popup.Footer>
  </>
}
```

## Recipes

**A map beside a grid** of the same records: draw both in one `DatasetControl.Body`. They share the records, the search and the selection. Here opening a row flies to its pin.

```tsx
import React from 'react'
import { Stack } from '@fluentui/react'
import { DatasetControl, Grid, Map } from '@talxis/frontend'
import type { IGrid, ILeaflet, IMap } from '@talxis/frontend'

const FLEX_HALF = { root: { flexBasis: 340 } }

export const OfficeMapAndList = () => {
  const mapRef = React.useRef<IMap>()
  const onGridSetup = (grid: IGrid) => {
    grid.hooks.openRecord.add(request => {
      request.isHandled = true
      const point = mapRef.current?.getPoint(request.record)
      if (point) {
        (mapRef.current?.modules.get('library') as ILeaflet).getInstance()?.flyTo([point.latitude, point.longitude], 13)
      }
    })
  }
  return <DatasetControl.Root onLoad={loadOffices}>
    <DatasetControl.Body>
      <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
        <Stack.Item grow styles={FLEX_HALF}><Grid.ClientSide onSetup={onGridSetup} /></Stack.Item>
        <Stack.Item grow styles={FLEX_HALF}>
          <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='360px' onReady={map => { mapRef.current = map }} />
        </Stack.Item>
      </Stack>
    </DatasetControl.Body>
  </DatasetControl.Root>
}
```

**Something of your own on the map**, such as lines or areas: children of the `map` slot. Install `react-leaflet` 3 in your app, the version the library uses, so both share one copy.

```tsx
import { Polyline } from 'react-leaflet'
import { Map, useMap, useMapRecords, useTheme } from '@talxis/frontend'

const Route = () => {
  const map = useMap()
  const theme = useTheme()
  const points = useMapRecords().map(record => map.getPoint(record)!)
  return <Polyline positions={points.map((point): [number, number] => [point.latitude, point.longitude])} pathOptions={{ color: theme.palette.themePrimary }} />
}

export const ROUTE_COMPONENTS: React.ComponentProps<typeof Map.Leaflet.Root>['components'] = {
  map: { onRender: props => <Map.Leaflet.Ui.Map.Container {...props}>{props.children}<Route /></Map.Leaflet.Ui.Map.Container> },
}
```

**An icon in the pin**: `marker.pin.onRenderDot`. The pin is a square turned by 45°, so turn the icon back.

```tsx
import { Icon, mergeStyles } from '@fluentui/react'
import { Map } from '@talxis/frontend'

const PIN_ICON_CLASS = mergeStyles({ color: 'white', fontSize: 12, transform: 'rotate(45deg)' })
export const ICON_PIN: React.ComponentProps<typeof Map.Leaflet.Root>['components'] = {
  marker: { pin: { onRenderDot: () => <Icon iconName='CityNext' className={PIN_ICON_CLASS} /> } },
}
```

**Move a pin after an edit**: pins follow the loaded data, not `setValue`. Save the record, then `provider.refresh()`.

**Show that a search is loading**: the map stays as it is meanwhile. Cover it with `map.loading.show('Loading…')`, which returns what takes the cover off, on the provider's `onLoading` event.

## API

Props of both maps: `fieldMapping`, `height`, `className`, `components`, `children`, `modules`, `onSetup(map)`, `onLoad(map)`, `onReady(map)`. `onReady` runs once the library has drawn its map; take the instance there.

`map` (`IMap`, also `useMap()` inside the map): `provider`, `getPoint(record)` (`undefined` without a position), `viewport` (`fit()`, `getView()`, `events`), `modules`, `loading`, `lifecycle`. Each load of the `DatasetControl`, such as a change of view, builds the map again with a new `IMap`; subscribe in `onSetup` each time.

| Slot in `components` | Draws |
|---|---|
| `marker.pin` | `onRenderPin({ color?, children })`, `onRenderDot`, `onRender`: the pin, 32 × 40 px, its tip on the position |
| `marker.popup` | `onRender({ record })` for the whole content; or `header`, `body`, `fieldList`, `field` to restyle the default |
| `marker.popup.container` | The bubble around it |
| `map` | `onRender` (the library's map and its children); on Leaflet also `onRenderTileLayer({ url, attribution })` |
| `container`, `loading`, `errorMessage` | The box; what shows until the map is ready; a failed load with *Try again* |

How slots and modules work in every control: `talxis-frontend-extending.md`.

## Draw with a map library of your own

`Map.Root` works out the pins and the view; you give a module named `library` and draw the map as its child. This one draws a plain SVG:

```tsx
import React from 'react'
import { DatasetControl, Map, useMap, useMapRecord } from '@talxis/frontend'
import type { IMapModule, IMapViewRequest } from '@talxis/frontend'

const MARGIN = 2
const SVG_LIBRARY: IMapModule = { name: 'library', onLoad: () => ({ getInstance: () => undefined }) }

const getViewBox = (request: IMapViewRequest) => {
  const { north, south, east, west } = 'bounds' in request
    ? request.bounds
    : { north: request.center.latitude, south: request.center.latitude, east: request.center.longitude, west: request.center.longitude }
  return [west - MARGIN, -north - MARGIN, east - west + 2 * MARGIN, north - south + 2 * MARGIN].join(' ')
}

const Dot = () => {
  const record = useMapRecord()
  const { latitude, longitude } = useMap().getPoint(record)!
  return <circle cx={longitude} cy={-latitude} r={0.2} fill='currentColor'><title>{record.getFormattedValue('name')}</title></circle>
}

const SvgMap = () => {
  const { viewport } = useMap()
  const [viewBox, setViewBox] = React.useState<string>()
  React.useEffect(() => {
    const stop = viewport.events.addEventListener('onViewRequested', request => setViewBox(getViewBox(request)))
    //asks for the first view
    viewport.fit()
    return stop
  }, [viewport])
  return <svg viewBox={viewBox} height='100%'>
    <Map.Markers><Dot /></Map.Markers>
  </svg>
}

export const OfficeSketch = (props: { onLoad: React.ComponentProps<typeof DatasetControl.Root>['onLoad'] }) => <DatasetControl.Root onLoad={props.onLoad}>
  <Map.Root fieldMapping={{ latitude: 'lat', longitude: 'lng' }} modules={[SVG_LIBRARY]} height='480px'><SvgMap /></Map.Root>
</DatasetControl.Root>
```

`Map.Markers` draws its child once for each record with a position, so `useMapRecord()` and the `Map.Popup` parts work in it. `getInstance()` returns your library's map for code outside.

## Pitfalls

- **`Map` outside a `DatasetControl` throws.** It has no `provider` prop.
- **`useMap` of `react-leaflet` is another hook**: it returns Leaflet's map. Rename one when a file needs both.
- **`getInstance()` is `undefined` until the map is drawn.** Use it from `onReady` or from a click.
- **`Map.Root` alone draws an empty box.** Only `Map.Leaflet.Root` and `Map.GoogleMaps.Root` bring a map.
