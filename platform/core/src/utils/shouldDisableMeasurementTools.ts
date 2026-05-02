import { isMobileDevice } from './isMobileDevice';

/**
 * Determines if all tools should be disabled based on app configuration and device type
 * @param appConfig - The application configuration object
 * @returns boolean - true if all tools should be disabled
 */
export function shouldDisableAllToolsOnMobile(appConfig?: { disableAllToolsOnMobile?: boolean }): boolean {
  // Check if the configuration option exists and is enabled
  const configDisabled = appConfig?.disableAllToolsOnMobile === true;

  // Check if we're on a mobile device
  const isMobile = isMobileDevice();

  // Disable all tools if both conditions are met
  return configDisabled && isMobile;
}

/**
 * @deprecated Use shouldDisableAllToolsOnMobile instead
 * Determines if measurement tools should be disabled based on app configuration and device type
 * @param appConfig - The application configuration object
 * @returns boolean - true if measurement tools should be disabled
 */
export function shouldDisableMeasurementTools(appConfig?: { disableAllToolsOnMobile?: boolean; disableMeasurementToolsOnMobile?: boolean }): boolean {
  // For backward compatibility, check both old and new config options
  const configDisabled = appConfig?.disableAllToolsOnMobile === true || appConfig?.disableMeasurementToolsOnMobile === true;

  // Check if we're on a mobile device
  const isMobile = isMobileDevice();

  // Disable tools if both conditions are met
  return configDisabled && isMobile;
}

export default shouldDisableAllToolsOnMobile;
