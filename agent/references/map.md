# Map

Shows the records of the `DatasetControl` around it as pins, each at the latitude and longitude two of its columns hold; a click on a pin opens a popup about that record. `Map.Leaflet` (Leaflet over map tiles, no key) and `Map.GoogleMaps` (Google Maps JavaScript API, needs a key) are `Map` with a map library built in; use `Map` itself only to draw with a library of your own.

## Imports

```ts
import {
  Map,                                                         // Map.Root, Map.Leaflet, Map.GoogleMaps, Map.Popup, Map.Markers, Map.Ui
  useMap, useMapModule, useMapRecords, useMapRecord,           // React hooks
  Card, Field,                                                 // shared pieces popups are drawn from
  DatasetControl, useDataProvider, useDataProviderEvents, useDatasetControl,
} from '@talxis/base-controls';
import type {
  IMap, IMapProps, ILeafletProps, IGoogleMapsProps, IMapFieldMapping, IMapPoint, IMapBounds,
  IMapModule, IMapModuleMap, IMapServiceMap, IMapLibrary, IMapViewRequest, Viewport, IViewportEvents,
  ILeaflet, ILeafletEvents, IGoogleMaps, IGoogleMapsEvents,
  IMapComponents, ILeafletComponents, IGoogleMapsComponents,
} from '@talxis/base-controls';
import 'leaflet/dist/leaflet.css'; // once per app, for Map.Leaflet
```

A part's own props are typed from its namespace path: `React.ComponentProps<typeof Map.Ui.Marker.Pin>`, `React.ComponentProps<typeof Map.Ui.Marker>['components']`.

`Map` shadows the global `Map` constructor in a module that imports it; import it as `Map as BcMap` if that module also needs `new Map()`.

## Minimal usage

```tsx
import 'leaflet/dist/leaflet.css';
import ReactDOM from 'react-dom';
import { App, DatasetControl, Map } from '@talxis/base-controls';
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data';

const CAPITALS = [
  { name: 'Prague', lat: 50.0755, lng: 14.4378 },
  { name: 'Vienna', lat: 48.2082, lng: 16.3738 },
  { name: 'Berlin', lat: 52.52, lng: 13.405 },
];

// called on every load of the control; a new provider each time
const loadCities = async () => ({
  provider: new MemoryDataProvider({
    dataSource: CAPITALS,
    metadata: { PrimaryIdAttribute: 'name', PrimaryNameAttribute: 'name', LogicalName: 'capital' },
    columns: [
      { name: 'name', displayName: 'Capital', dataType: DataTypes.SingleLineText, isPrimary: true },
      // hidden: loaded for the pins, kept out of the default popup
      { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
      { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
    ],
  }),
});

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' };

const Capitals = () => <DatasetControl.Root onLoad={loadCities}>
  <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px' />
</DatasetControl.Root>;

ReactDOM.render(<App><Capitals /></App>, document.getElementById('root'));
```

## API

### Where the map gets its records and positions

- The map takes no provider prop. It reads the provider of the `DatasetControl` it is inside (`useDataProvider()`), directly or in `DatasetControl.Body`; outside one it throws *This component must be rendered inside a DatasetControl.*
- It never looks for coordinates on its own: `fieldMapping` is required and names the two columns. A value may be a number or a numeric string (`'50.0755'`, parsed with `parseFloat`); a record whose latitude or longitude is not a number gets no pin and is left out of `useMapRecords()`.
- Pins follow every load of the provider (`onNewDataLoaded`): a view switch, a search, a filter, `provider.refresh()`.

### `Map` props (`IMapProps`)

| Prop | Type | Default | Notes |
|---|---|---|---|
| `fieldMapping` | `IMapFieldMapping` = `{ latitude: string; longitude: string }` | required | Column names, decimal degrees. Read live. |
| `modules` | `IMapModule[]` | required on `Map` | Read on every mount; one must be named `library`, else the mount fails with *Map needs a library module…*. |
| `onSetup` | `(map: IMap) => void` | – | Each mount's map, before its modules load; subscribe here. |
| `onReady` | `(map: IMap) => void` | – | Once per mount, when loaded and drawn. |
| `onLoad` | `(map: IMap) => void \| Promise<void>` | – | Once per mount after the modules; the loading state stays until its promise settles; a rejection fails the mount. |
| `height` | `string` | – | A length such as `'480px'`. Left out: fills its parent (flex parent's free space, or the parent's height), never under 200px. |
| `className` | `string` | – | Added to the map's box. |
| `components` | `IMapComponents` | defaults | `container`, `loading`, `errorMessage` (see Slots). |
| `children` | `ReactNode` | – | Drawn in the map's box once the modules loaded, under the library's map; `useMap()` works there. |

### `Map.Leaflet` props (`ILeafletProps`)

All `Map` props except: `modules` optional (further modules, loaded after Leaflet), `components: IMapComponents & ILeafletComponents`, and:

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tileUrl` | `string` | `'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'` | `{z}`/`{x}`/`{y}`, optional `{s}`, `{r}`. A change mounts the map again. |
| `attribution` | `string` (HTML) | OpenStreetMap's credit | A change mounts the map again. |

`Map.Leaflet.Root` draws its adapter `Map.Leaflet.Map` (the Leaflet map with `Map.Leaflet.Markers`, a pin and popup per record), then its children; both adapters read `useMapModule('library')`, so they work only under `Map.Leaflet.Root`. Starts at Czechia (49.8175, 15.4730) zoom 6 until the viewport moves it. Leaflet's stylesheet is the app's to import. Tiles do not follow a dark theme; pick dark tiles.

### `Map.GoogleMaps` props (`IGoogleMapsProps`)

All `Map` props except: `modules` optional (loaded after Google Maps), `components: IMapComponents & IGoogleMapsComponents`, and:

| Prop | Type | Default | Notes |
|---|---|---|---|
| `apiKey` | `string` | required | Maps JavaScript API key. The API loads once per page under the first key; a later key is ignored until reload. A change mounts the map again. |
| `mapId` | `string` | `'DEMO_MAP_ID'` | Map ID from Google Cloud *Map management*; needed for Advanced Markers (the pins). `DEMO_MAP_ID` is for development. A change mounts again. |

Its adapters are `Map.GoogleMaps.Map` and `Map.GoogleMaps.Markers`, as for Leaflet. Drawn with `@vis.gl/react-google-maps` without Google's default UI (`disableDefaultUI`), dark when the theme `isInverted`. The map shows its loading state until the API has loaded.

### The map: `IMap` (from `onSetup`/`onReady`/`onLoad`, or `useMap()`)

A new `IMap` per mount. `Map` runs on the shared runtime host, so `IMap extends IRuntime` (details in `runtime.md`; the control around it in `dataset-control.md`).

| Member | Type | Notes |
|---|---|---|
| `getPoint(record)` | `(record: IRecord) => IMapPoint \| undefined` | `{ latitude, longitude }`; `undefined` when either is not a number. |
| `modules` | `IServiceLocator<IMapModuleMap>` | `get(name)` (throws if missing), `find`, `has`, `observe(name, effect)`. `library` is always there. |
| `provider` | `IDataProvider` | The surrounding `DatasetControl`'s provider. |
| `viewport` | `Viewport` | Asks the library to move its map to the pins (below). |
| `services` | `IServiceRegistry<IMapServiceMap>` | Only what modules provide, by augmenting `IMapServiceMap`. |
| `lifecycle` | `IRuntimeLifecycle` | `getStatus()`, `getError()`, `isDestroyed()`, `remount()`, `waitUntil(promise)`, `events`. |
| `loading` | `IRuntimeLoading` | `show(message?)` covers the map's box; returns the hide function. |
| `execute(operation, parameters?)`, `executor` | | Runs an action under the cover; a throw opens the error dialog. |
| `notifications` | | Its messages show only where a `RuntimeHost.NotificationBar` (`DatasetControl.Notifications`) is drawn among the map's children. |

### The viewport: `map.viewport` (`Viewport`)

| Member | Signature | Notes |
|---|---|---|
| `fit()` | `() => void` | Asks for the view of the current pins; with none, guesses the user's location unless pins were shown before. Called on every `onNewDataLoaded`, and by `Map.Leaflet`/`Map.GoogleMaps` once their map is drawn. |
| `getView()` | `() => IMapViewRequest \| undefined` | Without moving; `undefined` while no record has a position. |
| `events` | `EventEmitter<IViewportEvents>` | `onViewRequested(request: IMapViewRequest)`: the library moves its map. `addEventListener` returns the remover. |

| Pins | View requested (`IMapViewRequest`) |
|---|---|
| none, nothing shown yet | IP lookup at `https://get.geojs.io/v1/ip/geo.json` after 400ms (2.5s timeout): `{ center, zoom: 8 }`; on failure nothing moves |
| one | `{ center: IMapPoint, zoom: 15 }` |
| more | `{ bounds: IMapBounds /* north, south, east, west */, padding: 48 }` |

### The library module: `map.modules.get('library')` / `useMapModule('library')`

Typed `IMapLibrary`; cast to the concrete one.

| Member | On | Notes |
|---|---|---|
| `getInstance()` | every `IMapLibrary` | The library's own map: Leaflet `L.Map` (`ILeaflet`), `google.maps.Map` (`IGoogleMaps`); `undefined` until drawn. |
| `events.onInstanceReady(instance)` | `ILeaflet`, `IGoogleMaps` | Fires once the library drew its map. |
| `getTiles()` | `ILeaflet` | `{ tileUrl, attribution }` in effect. |
| `getComponents()` | `ILeaflet`, `IGoogleMaps` | The `map` and `marker` slots handed to the root, read on every render. |
| `setInstance(instance)` | `ILeaflet`, `IGoogleMaps` | Called by the library's adapter once drawn; fits the view, fires `onInstanceReady`, returns the unsetter. Not for consumers. |
| `getParameters()` | `IGoogleMaps` | `{ apiKey, mapId?, getComponents? }`. |
| `getOpenRecordId()`, `openPopup(recordId)`, `closePopup()` | `IGoogleMaps` | One popup at a time; a click on the map closes it. |
| `events.onPopupChanged(recordId \| undefined)` | `IGoogleMaps` | Fires when a pin's popup opens or closes. |

Leaflet keeps its popup state itself: open one through Leaflet's own API (`getInstance()`), not through `ILeaflet`.
Each Leaflet pin is an `L.Marker` with its popup bound, so a record's popup opens from its coordinates:
```ts
const openPopup = (map: IMap, record: IRecord) => {
    const latLng = [Number(record.getValue('lat')), Number(record.getValue('lng'))]
    ;(map.modules.get('library') as ILeaflet).getInstance()?.eachLayer((layer: any) => {
        if (layer.getLatLng?.().equals(latLng) && layer.getPopup?.()) {
            layer.openPopup()
        }
    })
}
```

### `IMapModule`

| Member | Type | Notes |
|---|---|---|
| `name` | `keyof IMapModuleMap` | Unique per map; `onLoad`'s result is provided under it. |
| `priority` | `number` | Optional, default `0`; lower loads first, equal ones load together. Built-in libraries use `-100`. |
| `onLoad` | `(map: IMap, parameters: { signal: AbortSignal }) => T \| Promise<T>` | The map shows its loading state until all resolve; `signal` aborts when the mount goes or another module fails; a throw fails the load. |
| `onDestroy` | `(instance: T) => void` | Optional; as the mount goes, last loaded first. |

### React hooks and context (inside anything the map draws: children, pins, popups, `map` slot children)

| Name | Returns | Notes |
|---|---|---|
| `useMap()` | `IMap` | Throws outside a map. Not react-leaflet's `useMap`. |
| `useMapModule(name)` | `IMapModuleMap[name]` | Throws when that module is not loaded. |
| `useMapRecords()` | `IRecord[]` | Records with a position; re-renders on `onNewDataLoaded` only. |
| `useMapRecord()` | `IRecord` | The record of the pin being drawn; throws outside a pin or its popup. |

### Popup parts: `Map.Popup` (each reads the pin's record; `Header`/`FieldList`/`Field` throw outside a pin)

| Part | Props | Draws |
|---|---|---|
| `Map.Popup` | `components?: IPopupComponents` (the `marker.popup` keys) | `components.onRender({ record })` when given, else `Map.Popup.Renderer` with the other keys. |
| `Map.Popup.Renderer` | `components?` | The default popup: `Header`, then a `Body` with a `Field` for each column that is not `isHidden`, not `isPrimary`, and has a formatted value. |
| `Map.Popup.Header` | `statusColumnName?: string`, `components?` | The record's name (`getNamedReference().name`, else its id); `statusColumnName` adds an option set tag in the option's `Color`. |
| `Map.Popup.FieldList` | `children`, `components?: Partial<IFieldListComponents>` | Fields one under another. |
| `Map.Popup.Field` | `columnName: string`, `iconName?: string`, `components?: Partial<IFieldValueComponents>` | The column's formatted value under its display name; option sets as tags; nothing when empty. |

Shared read-only pieces from the root: `Field.Value` (`label`, `iconName?`, children = value), `Field.OptionSet` (`label?`, `color?`), `Field.Progress` (`percent` 0–100, `text`, `color?`), `Field.DateRange` (`range`, `duration?`), `Field.List`; `Card` with `Card.Header` (`.Start`, `.End`), `Card.Title`, `Card.Body`, `Card.Footer` (`.Start`, `.End`).

### Plain UI (no provider, no runtime; works out neither pins nor view)

| Name | Props |
|---|---|
| `Map.Ui.Container` | `height?`, `className?`, `children?`, `components?` |
| `Map.Ui.Marker` | `className?`, `components?`; a 32×40 box whose bottom centre is the tip |
| `Map.Ui.Marker.Pin` | `color?` (theme primary by default), `className?`, `children?` |
| `Map.Ui.Popup.Body` | `Card.Body` props: `children`, `components`; below a popup's header |
| `Map.Ui.Popup.Footer` | `Card.Footer` props; `Map.Ui.Popup.Footer.Start` / `.End`; a band at the bottom, below a divider |
| `Map.Ui.Skeleton` | `height?` (400px tall when left out), `showHeader?` (default `true`); fits `DatasetControl`'s `components.skeleton.onRender` |
| `Map.Leaflet.Ui.Map` | `tileUrl`, `attribution`, `defaultCenter: IMapPoint`, `defaultZoom`, `children?` (react-leaflet children), `className?`, `components?` |
| `Map.Leaflet.Ui.Popup` | `children?`, `className?`, `components?`; goes inside a react-leaflet `Marker` |
| `Map.GoogleMaps.Ui.Map` | `defaultCenter`, `defaultZoom`, `mapId`, `children?`, `className?`, `components?`; inside vis.gl's `APIProvider` |
| `Map.GoogleMaps.Ui.Popup` | `anchor?: google.maps.marker.AdvancedMarkerElement \| null`, `onClose?`, `children?`, `className?`, `components?` |

## Extension points

### Slots (all live)

`Map.Leaflet`/`Map.GoogleMaps` take one `components` object; `Map` takes only `container`, `loading`, `errorMessage`.

| Key | Slots (exact signature) | Default | Draws |
|---|---|---|---|
| `container` | `onRender(props: { className?: string; children: ReactNode })` | a `div` | The map's box |
| `loading` | `onRender(props: HTMLAttributes<HTMLDivElement>)`, `onRenderSpinner()`, `onRenderText(props: { text: string })` | a `div`, `LoadingBoundary.Spinner`, `LoadingBoundary.Text` | Until the map has loaded |
| `errorMessage` | `onRender(props: { title: string; details?: string; onOpenDetails?: () => void; onRetry?: () => void })` | `<RuntimeHost.Ui.MountError {...props} />` | A failed load |
| `map` (Leaflet) | `onRender(props /* className, center, zoom, children */)`, `onRenderTileLayer(props: { url: string; attribution: string })` | `Map.Leaflet.Ui.Map.Container`, `Map.Leaflet.Ui.Map.TileLayer` | react-leaflet `MapContainer` and `TileLayer` |
| `map` (Google) | `onRender(props /* className, center, zoom, mapId, colorScheme, children */)` | `Map.GoogleMaps.Ui.Map.Container` | vis.gl `Map` |
| `marker.pin` | `onRender(props: HTMLAttributes<HTMLDivElement>)`, `onRenderPin(props /* color?, className?, children? */)`, `onRenderDot(props: HTMLAttributes<HTMLDivElement>)` | `onRenderPin`: `Map.Ui.Marker.Pin`; the rest a `div` | Each pin: 32×40 box, teardrop (rotated −45°), white dot |
| `marker.popup.onRender` | `(props /* { record: IRecord } */) => JSX.Element \| null` | `Map.Popup.Renderer` | The whole popup content; the other `marker.popup` keys are then ignored |
| `marker.popup.header` | `header`, `headerStart`, `headerEnd`, `title`: `{ onRender }`; `status`: `{ onRender, onRenderLabel }` | Card header defaults, `<Field.OptionSet.Tag {...props} />` and a `span` | Default popup's header |
| `marker.popup.body` / `fieldList` / `field` | `body`: `Partial<ICardBodyComponents>`; `fieldList`: `Partial<IFieldListComponents>`; `field`: `Partial<IFieldValueComponents>` (`onRender`, `onRenderIcon`, `onRenderLabel`) | boxes, `<Field.Value.Icon {...props} />` | Default popup's body and every field |
| `marker.popup.container` (Leaflet) | `onRender(props: { className: string; children?: ReactNode })` | `Map.Leaflet.Ui.Popup.Window` (react-leaflet `Popup`, `closeButton={false}`) | The bubble |
| `marker.popup.container` (Google) | `onRender(props /* className, anchor, children, onClose */)` | `Map.GoogleMaps.Ui.Popup.Window` (vis.gl `InfoWindow`, `headerDisabled`) | The bubble |

Every slot under `marker` renders inside its pin, so `useMapRecord()`, `useMap()` and `useDataProviderEvents()` work in components drawn there. To keep a default and add to it, draw it: `props => <Map.Leaflet.Ui.Map.Container {...props}>{props.children}<Extra /></Map.Leaflet.Ui.Map.Container>`.

### Events

| Source | Event | Signature |
|---|---|---|
| `map.viewport.events` | `onViewRequested` | `(request: IMapViewRequest) => void` |
| `ILeaflet.events` | `onInstanceReady` | `(instance: L.Map) => void` |
| `IGoogleMaps.events` | `onInstanceReady` | `(instance: google.maps.Map) => void` |
| `IGoogleMaps.events` | `onPopupChanged` | `(recordId: string \| undefined) => void` |
| `map.lifecycle.events` | runtime lifecycle events | see `runtime.md` |

Record and selection changes come from the provider: `useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged'])`, or `provider.addEventListener(...)`.

### A module of your own

```ts
declare module '@talxis/base-controls' {
  interface IMapModuleMap { visits: { count(): number } }
}
const visitsModule: IMapModule<'visits'> = { name: 'visits', onLoad: map => ({ count: () => map.provider.getRecords().length }) };
// <Map.Leaflet.Root modules={[visitsModule]} … />; then useMapModule('visits').count()
```

### A map library of your own

`createLeafletModule` and `createGoogleMapsModule` are not exported. Use `Map` with a module named `library` whose `onLoad` returns an `IMapLibrary`, and draw the library's map as a child:

1. `onLoad` returns an object with `getInstance()`; it may be async (the map waits).
2. A child component wraps one pin in `<Map.Markers>`, which draws it once per record with a position inside that record's context, so `useMapRecord()` and `Map.Popup` parts work; the pin sits at `map.getPoint(useMapRecord())!`.
3. Subscribe to `map.viewport.events` `onViewRequested` and move your map; call `viewport.fit()` once your map is drawn for its first view.
4. Optionally hold the mount back with `map.lifecycle.waitUntil(promise)` in `onLoad` until your map is drawn (the built-in libraries do this); the child must still render meanwhile.

## Recipes

**To fill the parent**: leave out `height`; give the parent a height or make it a flex column.
```tsx
<div style={{ display: 'flex', flexDirection: 'column', height: 600 }}>
  <DatasetControl.Root onLoad={loadCities} height='100%'>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} />
  </DatasetControl.Root>
</div>
```

**To use other tiles** (a change remounts the map):
```tsx
<Map.Leaflet.Root fieldMapping={FIELD_MAPPING}
  tileUrl='https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
  attribution='Tiles &copy; <a href="https://www.esri.com">Esri</a>' />
```

**To use Google Maps**:
```tsx
<Map.GoogleMaps.Root fieldMapping={FIELD_MAPPING} apiKey={process.env.GOOGLE_MAPS_KEY!} mapId='your-map-id' height='440px' />
```

**To colour pins by a record value** (option set values come back as strings):
```tsx
const REGION_COLORS: Record<number, string> = { 1: '#4f6bed', 2: '#038387' };
const RegionPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
  const record = useMapRecord();
  return <Map.Ui.Marker.Pin {...props} color={REGION_COLORS[Number(record.getValue('region'))]} />;
};
// the teardrop is turned -45deg, so turn content in the dot back
const StarDot = (props: React.HTMLAttributes<HTMLDivElement>) =>
  Number(useMapRecord().getValue('population')) >= 2000000
    ? <Icon iconName='FavoriteStarFill' style={{ color: 'white', fontSize: 12, transform: 'rotate(45deg)' }} />
    : <div {...props} />;
const PINS: React.ComponentProps<typeof Map.Ui.Marker>['components'] = { onRenderPin: props => <RegionPin {...props} />, onRenderDot: props => <StarDot {...props} /> };
<Map.Leaflet.Root fieldMapping={FIELD_MAPPING} components={{ marker: { pin: PINS } }} />
```

**To compose a popup from the parts**:
```tsx
const Postcard = () => {
  const capital = useMapRecord();
  const largest = useMapRecords().reduce((a, b) => Number(a.getValue('population')) >= Number(b.getValue('population')) ? a : b);
  const share = Number(capital.getValue('population')) / Number(largest.getValue('population')) * 100;
  return <>
    <Map.Popup.Header statusColumnName='region' />
    <Map.Ui.Popup.Body>
      <Map.Popup.FieldList>
        <Map.Popup.Field columnName='country' iconName='Flag' />
        {/* Field.Value: Map.Popup.Field would format 1958 as 1,958 */}
        <Field.Value label='In the EU since' iconName='Calendar'>{capital.getValue('euSince')}</Field.Value>
        <Field.Progress percent={share} text={`${Math.round(share)}% of ${largest.getFormattedValue('name')}`} />
      </Map.Popup.FieldList>
    </Map.Ui.Popup.Body>
  </>;
};
<Map.Leaflet.Root fieldMapping={FIELD_MAPPING} components={{ marker: { popup: { onRender: () => <Postcard /> } } }} />
```

**To draw a popup all your own** (the bubble keeps its look; `useTheme()` keeps your content in the app's theme):
```tsx
const BoardingPass = () => {
  const theme = useTheme();
  const { formatting } = usePcfContext();
  const map = useMap();
  const capital = useMapRecord();
  const home = useMapRecords().find(record => record.getValue('name') === 'Prague')!;
  const from = map.getPoint(home)!, to = map.getPoint(capital)!;
  // rough flat-earth distance; use the haversine formula for real distances
  const km = Math.round(Math.hypot(to.latitude - from.latitude, to.longitude - from.longitude) * 111);
  return <div style={{ width: 240, padding: 12, color: theme.semanticColors.bodyText }}>
    <Text variant='xLarge'>PRA → {capital.getFormattedValue('name')?.slice(0, 3).toUpperCase()}</Text>
    <Text block>{formatting.formatInteger(km)} km</Text>
  </div>;
};
components={{ marker: { popup: { onRender: () => <BoardingPass /> } } }}
```

**To restyle the default popup instead of replacing it**:
```tsx
components={{ marker: { popup: {
  header: { title: { onRender: props => <span {...props} style={{ fontSize: 18 }} /> } },
  field: { onRenderLabel: props => <span {...props} style={{ fontWeight: 600 }} /> },
} } }}
```

**To change the pins by filtering the provider**:
```tsx
const YearSlider = () => {
  const provider = useDataProvider();
  const onChange = (year: number) => {
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'euSince', conditionOperator: Operators.LessThanOrEqual.Value, value: String(year) }] });
    provider.refresh();
  };
  return <Slider min={1958} max={2013} defaultValue={2013} onChange={onChange} />;
};
// Type, Operators from '@talxis/base-controls/data'; YearSlider sits inside the DatasetControl
```

**To draw something in the map's box** (re-renders on every load):
```tsx
const MemberCount = () => <Text>{useMapRecords().length} member states</Text>;
<Map.Leaflet.Root fieldMapping={FIELD_MAPPING}><MemberCount /></Map.Leaflet.Root>
```

**To fly to a pin, and back to all pins**:
```tsx
const Tour = () => {
  const map = useMap();
  const leaflet = useMapModule('library') as ILeaflet;
  const stops = useMapRecords().sort((a, b) => map.getPoint(a)!.longitude - map.getPoint(b)!.longitude);
  const stop = React.useRef(-1);
  const next = () => {
    stop.current = (stop.current + 1) % stops.length;
    const { latitude, longitude } = map.getPoint(stops[stop.current])!;
    leaflet.getInstance()?.flyTo([latitude, longitude], 11);
  };
  return <Stack horizontal tokens={{ childrenGap: 8 }}>
    <PrimaryButton text='Next' onClick={next} />
    <DefaultButton text='Show all' onClick={() => map.viewport.fit()} />
  </Stack>;
};
```

**To draw extra Leaflet layers** (react-leaflet children of the `map` slot):
```tsx
import { Polyline } from 'react-leaflet';
const Route = () => {
  const map = useMap();
  const points = useMapRecords().map(record => map.getPoint(record)!).map(p => [p.latitude, p.longitude] as [number, number]);
  return <Polyline positions={points} />;
};
components={{ map: { onRender: props => <Map.Leaflet.Ui.Map.Container {...props}>{props.children}<Route /></Map.Leaflet.Ui.Map.Container> } }}
```

**To reach the library's map from outside** (`onReady` fires once it is drawn):
```tsx
<Map.GoogleMaps.Root fieldMapping={FIELD_MAPPING} apiKey={key} onReady={map => {
  const googleMaps = map.modules.get('library') as IGoogleMaps;
  googleMaps.getInstance()?.setMapTypeId('satellite');
  googleMaps.events.addEventListener('onPopupChanged', id => console.log('open popup', id));
}} />
```

**To select records from a popup and act on them in the ribbon** (the map has no selection of its own):
```tsx
const useCapital = () => {
  const capital = useMapRecord();
  const provider = useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged']);
  const ids = provider.getSelectedRecordIds();
  const isSelected = ids.includes(capital.getRecordId());
  const toggle = () => provider.setSelectedRecordIds(isSelected ? ids.filter(id => id !== capital.getRecordId()) : [...ids, capital.getRecordId()]);
  return { capital, isSelected, toggle };
};
const TripPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => <Map.Ui.Marker.Pin {...props} color={useCapital().isSelected ? '#323130' : undefined} />;
const Popup = () => { const { isSelected, toggle } = useCapital(); return <><Map.Popup.Header /><Map.Ui.Popup.Body><Link onClick={toggle}>{isSelected ? 'Deselect' : 'Select'}</Link></Map.Ui.Popup.Body></>; };
// DatasetControl.Ribbon's onLoad runs again on every selection change
```

**To put the map in a full DatasetControl** (views, search, map-shaped skeleton, loading cover):
```tsx
const LoadingCover = () => {
  const control = useDatasetControl();
  const hide = React.useRef<() => void>();
  useEventEmitter<IDataProviderEventListeners>(useDataProvider(), 'onLoading', isLoading => {
    hide.current?.();
    hide.current = isLoading ? control.loading.show('Loading map data…') : undefined;
  });
  return null;
};
<DatasetControl.Root onLoad={loadTrip} height='560px' components={{ skeleton: { onRender: props => <Map.Ui.Skeleton {...props} /> } }}>
  <DatasetControl.Header>
    <DatasetControl.Header.Start><DatasetControl.ViewSwitcher /></DatasetControl.Header.Start>
    <DatasetControl.Header.End><DatasetControl.Ribbon /><DatasetControl.QuickFind /></DatasetControl.Header.End>
  </DatasetControl.Header>
  <DatasetControl.Body>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING}><LoadingCover /></Map.Leaflet.Root>
  </DatasetControl.Body>
</DatasetControl.Root>
// each view's getView returns the position columns with isHidden: true, so they load without showing
```

**To draw with a library of your own** (SVG route map):
```tsx
class RouteMap implements IMapLibrary { svg: SVGSVGElement | null = null; getInstance() { return this.svg; } }
const routeMapLibrary: IMapModule = { name: 'library', onLoad: () => new RouteMap() };
const toViewBox = (request: IMapViewRequest) => {
  const b = 'bounds' in request ? request.bounds
    : { north: request.center.latitude, south: request.center.latitude, east: request.center.longitude, west: request.center.longitude };
  return `${b.west - 2} ${-b.north - 2} ${b.east - b.west + 4} ${b.north - b.south + 4}`;
};
const Stop = () => {
  const record = useMapRecord();
  const { latitude, longitude } = useMap().getPoint(record)!;
  return <circle cx={longitude} cy={-latitude} r={0.3} fill='currentColor'><title>{record.getFormattedValue('name')}</title></circle>;
};
const RouteMapView = () => {
  const map = useMap();
  const routeMap = useMapModule('library') as RouteMap;
  const [viewBox, setViewBox] = React.useState<string>();
  React.useEffect(() => {
    const viewport = map.viewport;
    const stop = viewport.events.addEventListener('onViewRequested', request => setViewBox(toViewBox(request)));
    viewport.fit();
    return stop;
  }, []);
  return <svg ref={svg => { routeMap.svg = svg; }} viewBox={viewBox} style={{ flex: 1 }}>
    <Map.Markers><Stop /></Map.Markers>
  </svg>;
};
<DatasetControl.Root onLoad={loadCities}>
  <Map.Root fieldMapping={FIELD_MAPPING} modules={[routeMapLibrary]} height='480px'><RouteMapView /></Map.Root>
</DatasetControl.Root>
```

## Pitfalls

- **No `DatasetControl` around the map** → throws. The map has no `provider` prop; there is no `DataProviderScope`. Fix: put it inside `<DatasetControl.Root onLoad={…}>`.
- **Tiles in strips or misplaced** → Leaflet's CSS is missing. Fix: `import 'leaflet/dist/leaflet.css'` once.
- **`Map` shadows the global `Map`** → `new Map()` in that file builds nothing useful. Fix: `import { Map as BcMap }`.
- **`useMap` name clash with react-leaflet** → the package's returns `IMap`, react-leaflet's returns `L.Map`. Fix: alias one (`useMap as useLeafletMap`) or use `useMapModule('library').getInstance()`.
- **Map shows no pins**: `fieldMapping` names a wrong column, the columns are not loaded (a `DatasetControl` view must list them; use `isHidden: true`), or values are not numeric. There is no auto-detection.
- **Latitude/longitude show in the default popup** → they are visible, non-primary columns. Fix: mark them `isHidden: true` (still loaded) or replace the popup with `marker.popup.onRender`.
- **A pin does not move after `record.setValue('lat', …)`** → pins and `useMapRecords()` update only on `onNewDataLoaded`. Fix: save and `provider.refresh()`.
- **The view jumps back to all pins** → the viewport calls `fit()` on every provider load (search, filter, refresh). Fix: avoid needless `refresh()`; re-apply your own view in `onViewRequested` only if you replace the behaviour in a library of your own.
- **Network call to `get.geojs.io`** when no record has a position (IP-based guess). A CSP may block it; it then stays on Czechia, zoom 6.
- **Pins/popups do not update on selection or value change** → slot components re-render only with their pin. Fix: `useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged'])` in the component.
- **`marker.popup.header` etc. ignored** → they apply to the default popup only; `marker.popup.onRender` replaces all content.
- **`Map.Popup.Field` shows `1,958` for a year** → it formats by data type. Fix: `<Field.Value label='…'>{record.getValue('col')}</Field.Value>`.
- **Option set comparisons fail** → `getValue()` returns the value as a string. Fix: `Number(record.getValue('region'))`.
- **Icon in `onRenderDot` is tilted** → the teardrop is rotated −45°. Fix: `transform: 'rotate(45deg)'` on the content.
- **`useMapRecord()` throws** outside a pin/popup; **`useMapModule(name)` throws** when the module was not passed. Use `map.modules.find(name)` to probe.
- **`getInstance()` is `undefined`** before the library draws. Fix: use it from `onReady`, from `events.onInstanceReady`, or from event handlers in children.
- **New Google key ignored** → the Maps API loads once per page under the first key. Fix: reload the page. **Pins missing on Google** with a custom style → Advanced Markers need a Map ID (`mapId`).
- **Changing `tileUrl`, `attribution`, `apiKey` or `mapId` remounts the map** (new `IMap`, view fits again); changing `modules` alone does nothing until the next mount.
- **`Map` without children draws only an empty box** → it draws no pins itself; only `Map.Leaflet`/`Map.GoogleMaps` include a library adapter.
- **No loading state while the provider reloads** after the first draw. Fix: cover with `useDatasetControl().loading.show()` on the provider's `onLoading` (see recipe).
- **`DatasetControl` remounts its body on every load** (view switch, Edit columns save) → the map is a new `IMap` each time; keep state outside, re-subscribe in `onSetup`/`onReady`.
- **Dark theme with Leaflet** → OSM tiles stay light. Fix: pass dark tiles via `tileUrl`. Google turns dark by itself.
- **`IGoogleMaps.getInstance()` typing** needs the `google.maps` global types (`@types/google.maps`).
