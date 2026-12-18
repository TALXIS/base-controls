# PCF entries

What a PCF in INT0015 or the Portal extends to run these controls. The name of each piece says who uses it, and its folder says the same.

## Two kinds of dataset PCF

- **Virtual**: brings its own views, in a JSON binding.
- **Bound**: shows the view its host hands it through a `<data-set>`.

| Name starts with | Folder | Used by |
|---|---|---|
| `Pcf…` | `base` | every PCF |
| `PcfDataset…` | `dataset/shared` | both kinds of dataset PCF |
| `PcfVirtualDataset…` | `dataset/virtual` | virtual dataset PCFs |
| `PcfBoundDataset…` | `dataset/bound` | bound dataset PCFs, in Power Apps and the Portal |
| `PowerAppsDataset…` | `dataset/bound/power-apps` | bound dataset PCFs, only while in Power Apps |
| `PortalDataset…` | `dataset/bound/portal` | bound dataset PCFs, only while in the Portal |

`form` holds `PcfXrmFormEntry`, a helper the form PCF calls; it isn't built on `base`.

## Which PCF uses what

| | VirtualDataset | Grid | `View` in the Portal |
|---|---|---|---|
| Extends | `PcfVirtualDatasetEntry` | `PcfBoundDatasetEntry` | `PcfBoundDatasetEntry` |
| Draws in | `createPcfVirtualDatasetFrame` | `createPcfBoundDatasetFrame` | in place, through `onRenderControl` |
| Dataset control | `PcfVirtualDatasetControl` | `PowerAppsDatasetControl` in Power Apps, the Portal's own in the Portal | the Portal's own, handed over as `IPcfBoundDatasetHost` |
| Grid | `PcfDatasetGrid` | `PcfBoundDatasetGrid` | `PcfBoundDatasetGrid` |

`PcfBoundDatasetGrid` is `PcfDatasetGrid` plus the host's commands in its rows, so both share the same grid defaults.

## Files

```
base/
  PcfReactEntry            the class every PCF extends
  PcfApp                   context, state, themes, labels and errors around the content
  PcfFrame                 draws the content in an iframe
  PcfPage                  whether the PCF is on a new form or a home page
  PcfHarnessMock           stands in for Power Apps in the PCF test harness
  unavailable/             the message shown until the record is saved
dataset/
  shared/
    PcfDatasetInputs       the manifest inputs both kinds read
    PcfDatasetConfig       a view's shape, and running the client API script
    PcfDatasetColumns      lays columns and metadata over the provider's, filling {{ field }}
    PcfDatasetTranslations translates {{t 'key'}}
    PcfDatasetGrid         the grid, its defaults and its modules
  virtual/
    PcfVirtualDatasetEntry
    PcfVirtualDatasetControl
    PcfVirtualDatasetMock  demo views in the PCF test harness
  bound/
    PcfBoundDatasetEntry
    PcfBoundDatasetControl   draws the platform's dataset control, in the frame or in place
    PcfBoundDatasetPlatform  one host's side of the PCF, picked once in init
    PcfBoundDatasetBindings  turns the bindings and the script into the view to open
    PcfBoundDatasetGrid
    PcfBoundDatasetHost      what a host with its own dataset control hands over
    InlineRibbon             the host's commands in the rows
    power-apps/
      PowerAppsDatasetPlatform
      PowerAppsDatasetControl
      PowerAppsDatasetBridge   keeps the host's data-set and our provider on the same query
    portal/
      PortalDatasetPlatform
      PortalDatasetControl     the dataset control the Portal hands over
form/
  PcfXrmFormEntry
```

## Rules

- `shared` never imports `virtual` or `bound`, and those two never import each other.
- A default lives in the component that uses it: the grid's in `PcfDatasetGrid`, the header's and footer's in each dataset control.
- Power Apps fills in a manifest's defaults and the Portal doesn't, so a default has to be in the code too.
