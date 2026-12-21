import type { PortalDatasetPlatform } from './portal/PortalDatasetPlatform';
import type { IPcfBoundDatasetEntryInputs } from './PcfBoundDatasetEntry';
import type { PowerAppsDatasetPlatform } from './power-apps/PowerAppsDatasetPlatform';

/** One host's side of a bound dataset PCF, told apart by `kind`. */
export type PcfBoundDatasetPlatform<TData = unknown, IInputs extends IPcfBoundDatasetEntryInputs = any> = PowerAppsDatasetPlatform<TData, IInputs> | PortalDatasetPlatform;
